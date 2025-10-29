import * as THREE from "three";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DevHelpers } from "./helpers/devHelpers.ts";
import { ShaderParticles } from "./helpers/shaderParticles.ts";

const scene = new THREE.Scene();
const clock = new THREE.Clock();

// CAMERA

const initialCameraXPosition = 5;
const initialCameraYPosition = 1;
const initialCameraZPosition = 4;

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
draco.setDecoderConfig({ type: "js" });
draco.setDecoderPath("https://www.gstatic.com/draco/v1/decoders/");
loader.setDRACOLoader(draco);

const boulderUrl = new URL("/models/stand.glb", import.meta.url).href;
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
        const loaderElement = document.getElementById("loader");
        const loaderMessage = document.getElementById("loader-message");
        if (loaderElement && loaderMessage) {
            const loadedPercent = Math.floor((xhr.loaded / xhr.total) * 100);

            loaderMessage.innerText = `Loading ${loadedPercent}%`;
            loaderElement.style.setProperty("--progress", `${loadedPercent}%`);
        }
    },
    // onError
    (err) => {
        console.error("Failed to load GLTF model:", boulderUrl, err);
    },
);

function hideLoader() {
    let opacity = 1;
    const loaderElement = document.getElementById("loader");
    if (loaderElement) {
        const interval = setInterval(() => {
            opacity -= 0.05;
            if (opacity > 0) {
                loaderElement.style.opacity = String(opacity);
            } else {
                clearInterval(interval);
                loaderElement.style.display = "none";
            }
        }, 30);
    }
}

// LIGHTS
const ambientLight = new THREE.AmbientLight(0xffffff, 0.65);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
directionalLight.position.set(4, 4, 3);
directionalLight.castShadow = true;
scene.add(directionalLight);

// PARTICLES

const particles = new ShaderParticles(500, scene);
particles.init();

// RENDERER

const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: "high-performance",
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

const devModeControl = document.getElementById("devModeControl");
let helpers: DevHelpers | undefined;

if (devModeControl) {
    helpers = new DevHelpers(scene);
    devModeControl.addEventListener("click", onDevCodeClick);
    function onDevCodeClick() {
        if (!helpers) {
            console.error("DevHelpers not initialized");
            return;
        }

        if (helpers.stets) {
            helpers.unmount();
        } else {
            helpers.mount();
        }
    }
}

// MOUSE

const mouse = { x: 0, y: 0 };
const wheel = { position: 0, max: 100 };

const targetPoints: Record<
    number,
    { pos: THREE.Vector3; look: THREE.Vector3 }
> = {
    0: {
        pos: new THREE.Vector3(
            initialCameraXPosition,
            initialCameraYPosition,
            initialCameraZPosition,
        ),
        look: new THREE.Vector3(0, 0, 0),
    },
    20: {
        pos: new THREE.Vector3(0, 0, 1.05),
        look: new THREE.Vector3(-2.5, 0.5, 0.75),
    },
    40: {
        pos: new THREE.Vector3(-1.2, 0.32, 0.1),
        look: new THREE.Vector3(-1.85, 0.1, -3.7),
    },
    50: {
        pos: new THREE.Vector3(-0.98, 0.21, 0.1),
        look: new THREE.Vector3(-0.55, 0.21, -3.27),
    },
    60: {
        pos: new THREE.Vector3(-0.12, 0.21, 0.21),
        look: new THREE.Vector3(0.05, 0.21, -3.27),
    },
    70: {
        pos: new THREE.Vector3(1.3, 0.32, 0.32),
        look: new THREE.Vector3(1.19, 0.21, -3.27),
    },
    80: {
        pos: new THREE.Vector3(2.17, 0, 0.32),
        look: new THREE.Vector3(2.5, 0.65, -4.14),
    },
    100: {
        pos: new THREE.Vector3(
            initialCameraXPosition,
            initialCameraYPosition,
            initialCameraZPosition,
        ),
        look: new THREE.Vector3(0, 0, 0),
    },
};

function getInterpolatedCamera(scroll: number) {
    const keys = Object.keys(targetPoints)
        .map(Number)
        .sort((a, b) => a - b);
    let prevKey: number = keys[0];
    let nextKey: number = keys.at(-1) as number;

    // Находим ближайшие ключи
    for (let i = 0; i < keys.length - 1; i++) {
        if (scroll >= keys[i] && scroll <= keys[i + 1]) {
            prevKey = keys[i];
            nextKey = keys[i + 1];
            break;
        }
    }
    console.clear();
    console.log({ prevKey, nextKey, scroll });

    const progress = (scroll - prevKey) / (nextKey - prevKey);

    return {
        pos: new THREE.Vector3().lerpVectors(
            targetPoints[prevKey].pos,
            targetPoints[nextKey].pos,
            progress,
        ),
        look: new THREE.Vector3().lerpVectors(
            targetPoints[prevKey].look,
            targetPoints[nextKey].look,
            progress,
        ),
    };
}

document.addEventListener("mousemove", (e) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
});

document.addEventListener("wheel", (e) => {
    wheel.position += e.deltaY * 0.025;
    if (wheel.position > wheel.max) wheel.position = 0;
    if (wheel.position < 0) wheel.position = wheel.max;
});

// Animation loop

const targetQuat = new THREE.Quaternion();

function animate() {
    // particles animation
    particles.update(clock);

    const { pos, look } = getInterpolatedCamera(wheel.position);

    // smooth camera follow
    const newPos = pos.clone();
    newPos.x = pos.x * Math.cos(mouse.x * Math.PI * 0.2);
    newPos.y = pos.y + mouse.y * 0.2;
    newPos.z = pos.z + Math.sin(mouse.y * Math.PI * 0.2);

    camera.position.lerp(newPos, 0.05);

    // smooth camera lookAt
    const m = new THREE.Matrix4().lookAt(camera.position, look, camera.up);
    targetQuat.setFromRotationMatrix(m);
    camera.quaternion.slerp(targetQuat, 0.1);

    if (helpers?.stets) {
        helpers.stets.update();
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
window.addEventListener("resize", onWindowResize);
