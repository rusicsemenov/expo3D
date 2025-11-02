import * as THREE from 'three';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import {
    initialCameraXPosition,
    initialCameraYPosition,
    initialCameraZPosition,
    particlesCount,
} from './constants/initialOptions.ts';
import { DevHelpers } from './helpers/devHelpers.ts';
import { getInterpolatedCamera } from './helpers/getInterpolatedCamera.ts';
import { MouseControl } from './helpers/mouseControll.ts';
import { ShaderParticles } from './helpers/shaderParticles.ts';
import { VideoScreen } from './helpers/videoScreen.ts';

import '../public/style.css';
import { bannersPositionObject } from './constants/targetPoints.ts';
import {
    BannerController,
    type TBannerMesh,
} from './helpers/bannerController.ts';
import { startGSAPAnimation } from './helpers/gsap.ts';

const scene = new THREE.Scene();
const clock = new THREE.Clock();

let activeMesh: THREE.Intersection<
    THREE.Object3D<THREE.Object3DEventMap>
> | null = null;

// CAMERA

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000,
);
camera.position.set(
    initialCameraXPosition,
    initialCameraYPosition,
    initialCameraZPosition,
);

// LOADER

const loader = new GLTFLoader();

const draco = new DRACOLoader();
draco.setDecoderConfig({ type: 'js' });
draco.setDecoderPath('https://www.gstatic.com/draco/v1/decoders/');
loader.setDRACOLoader(draco);

// Load GLTF model

const boulderUrl = new URL('/models/stand.glb', import.meta.url).href;
loader.load(
    boulderUrl,
    (gltf) => {
        gltf.scene.traverse((child) => {
            if (child instanceof THREE.Mesh) {
                child.material = new THREE.MeshStandardMaterial({
                    map: child.material.map,
                    color: child.material.color,
                    transparent: child.material.transparent,
                    opacity: child.material.opacity,
                    alphaTest: child.material.alphaTest,
                    roughness: 0.75,
                    metalness: 0.15,
                });

                child.castShadow = true;
                child.receiveShadow = true;
            }
        });
        scene.add(gltf.scene);
        hideLoader();
    },
    // onProgress
    (xhr) => {
        const loaderElement = document.getElementById('loader');
        const loaderMessage = document.getElementById('loader-message');
        if (loaderElement && loaderMessage) {
            const loadedPercent = Math.floor((xhr.loaded / xhr.total) * 100);

            loaderMessage.innerText = `Loading ${loadedPercent}%`;
            loaderElement.style.setProperty('--progress', `${loadedPercent}%`);
        }
    },
    // onError
    (err) => {
        console.error('Failed to load GLTF model:', boulderUrl, err);
    },
);

function hideLoader() {
    let opacity = 1;
    const loaderElement = document.getElementById('loader');
    if (loaderElement) {
        const interval = setInterval(() => {
            opacity -= 0.05;
            if (opacity > 0) {
                loaderElement.style.opacity = String(opacity);
            } else {
                clearInterval(interval);
                loaderElement.style.display = 'none';
                startGSAPAnimation();
            }
        }, 30);
    }
}

// PLANE GEOMETRIES FOR BANNERS

const bannersMap: Map<number, BannerController> = new Map();

for (const [point, pos] of Object.entries(bannersPositionObject)) {
    bannersMap.set(
        Number(point),
        new BannerController(
            scene,
            { x: pos.x, y: pos.y, z: pos.z },
            Number(point),
        ),
    );
}

function makeAllBannersInactive() {
    for (const banner of bannersMap.values()) {
        banner.makeInactive();
    }
}

// LIGHTS

const ambientLight = new THREE.AmbientLight(0xffffff, 0.65);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
directionalLight.position.set(4, 4, 3);
directionalLight.castShadow = true;
scene.add(directionalLight);

// VIDEO

const videoScreen = new VideoScreen(scene);

// PARTICLES

const particles = new ShaderParticles(particlesCount, scene);

// RENDERER

const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance',
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setAnimationLoop(animate);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;

document.body.appendChild(renderer.domElement);

// HELPERS

const devModeControl = document.getElementById('devModeControl');
let helpers: DevHelpers | undefined;

if (devModeControl) {
    helpers = new DevHelpers(scene);
    devModeControl.addEventListener('click', onDevCodeClick);
    function onDevCodeClick() {
        if (!helpers) {
            console.error('DevHelpers not initialized');
            return;
        }

        if (helpers.stats) {
            helpers.unmount();
        } else {
            helpers.mount();
        }
    }
}

// MOUSE

const mouseControl = new MouseControl();

// Raycaster for mouse interaction
const raycaster = new THREE.Raycaster();

// Animation loop
const targetQuat = new THREE.Quaternion();

// Tooltip handling

function isTargetPlane(
    object: THREE.Object3D | undefined,
): object is TBannerMesh {
    return Boolean(object && 'targetPoint' in object);
}

function setActiveMesh(mesh: THREE.Intersection | null): void {
    if (
        activeMesh &&
        mesh &&
        isTargetPlane(activeMesh.object) &&
        isTargetPlane(mesh.object) &&
        activeMesh.object.targetPoint !== mesh.object.targetPoint
    ) {
        makeAllBannersInactive();
    }

    activeMesh = mesh;
}

const tooltip = document.getElementById('tooltip');
function checkAndUpdateTooltip() {
    if (!tooltip) {
        return;
    }

    raycaster.setFromCamera(mouseControl.mouse, camera);
    const intersects = raycaster.intersectObjects(
        scene.children.filter((child) => 'isMesh' in child && child.isMesh),
        true,
    );

    if (intersects.length > 0) {
        setActiveMesh(intersects[0]);
    } else if (activeMesh) {
        makeAllBannersInactive();
        activeMesh = null;
    }

    if (activeMesh) {
        const { object } = activeMesh;

        if (object === videoScreen.screen) {
            const point = activeMesh.point.clone();
            point.project(camera);
            const x = (point.x * 0.5 + 0.5) * window.innerWidth;
            const y = (-point.y * 0.5 + 0.5) * window.innerHeight;
            tooltip.style.left = `${x}px`;
            tooltip.style.top = `${y}px`;
            if (!tooltip.classList.contains('active')) {
                tooltip.classList.add('active');
            }
        }

        if (isTargetPlane(object)) {
            const banner = bannersMap.get(object.targetPoint || -1);
            if (banner) {
                banner.makeActive();
            }
        }
    } else if (tooltip.classList.contains('active')) {
        tooltip.classList.remove('active');
    }
}

function animate() {
    // particles animation
    particles.update(clock);

    // stop unnecessary calculations if mouse didn't move
    if (!mouseControl.isTheSamePosition) {
        checkAndUpdateTooltip();
    }

    /**
     * camera animation based on scroll position
     */
    const { pos, look } = getInterpolatedCamera(mouseControl.wheel.position);

    // smooth camera follow
    const newPos = pos.clone();
    newPos.x = pos.x * Math.cos(mouseControl.mouse.x * Math.PI * 0.2);
    newPos.y = pos.y + mouseControl.mouse.y * 0.2;
    newPos.z = pos.z + Math.sin(mouseControl.mouse.y * Math.PI * 0.2);
    camera.position.lerp(newPos, 0.05);

    // smooth camera lookAt
    const m = new THREE.Matrix4().lookAt(camera.position, look, camera.up);
    targetQuat.setFromRotationMatrix(m);
    camera.quaternion.slerp(targetQuat, 0.1);

    // update helpers
    if (helpers?.stats) {
        helpers.stats.update();
    }

    renderer.render(scene, camera);
}

// RESIZE OBSERVER

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}
onWindowResize();
globalThis.addEventListener('resize', onWindowResize);

// HANDLE MOUSE OUTSIDE OF WINDOW

function stopRecalculatingMouseMovement() {
    setTimeout(() => mouseControl.savePosition(), 100);
}
document.addEventListener('mouseout', stopRecalculatingMouseMovement);
globalThis.addEventListener('blur', stopRecalculatingMouseMovement);
tooltip?.addEventListener('mouseover', stopRecalculatingMouseMovement);

document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;

    if (target.classList.contains('button-previous')) {
        mouseControl.setPreviousPosition();
    } else if (target.classList.contains('button-next')) {
        mouseControl.setNextPosition();
    }
});

globalThis.addEventListener('click', () => {
    raycaster.setFromCamera(mouseControl.mouse, camera);
    const intersects = raycaster.intersectObjects(
        scene.children.filter((child) => 'isMesh' in child && child.isMesh),
        true,
    );

    if (intersects.length > 0) {
        const clicked = intersects[0].object;
        if (isTargetPlane(clicked)) {
            mouseControl.setWheelPosition(clicked.targetPoint || 0);
        }
    }
});
