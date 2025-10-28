import "./style.css";

import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { DefaultParticles } from "./helpers/defaultParticles.ts";
import { DevHelpers } from "./helpers/devHelpers.ts";
import { ShaderParticles } from "./helpers/shaderParticles.ts";

const scene = new THREE.Scene();
const clock = new THREE.Clock();

// CAMERA

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000,
);
camera.position.set(2, 2, 7);

// BOX
const geometry = new THREE.BoxGeometry(0.5, 0.5, 0.5);
const material = new THREE.MeshPhongMaterial({
    color: 0x00ff00,
    // wireframe: true,
});
const cube = new THREE.Mesh(geometry, material);
cube.castShadow = true;
cube.receiveShadow = true;

scene.add(cube);

// BOX
const geometry2 = new THREE.BoxGeometry(1, 1, 1);
const material2 = new THREE.MeshPhongMaterial({
    color: 0x00ff00,
    // wireframe: true,
});
const cube2 = new THREE.Mesh(geometry2, material2);
cube2.position.set(-2, 0, 0);
cube2.castShadow = true;
cube2.receiveShadow = true;

scene.add(cube2);

// LIGHTS
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const pointLight = new THREE.PointLight("#fff", 20);
pointLight.position.set(1.8, 0.7, 0);

pointLight.castShadow = true;
pointLight.shadow.mapSize.width = 2048; // 512, 1024, 2048
pointLight.shadow.mapSize.height = 2048;
pointLight.shadow.camera.far = 10;
pointLight.shadow.radius = 25;

scene.add(pointLight);

// PARTICLES

// const particles = new DefaultParticles(500, scene);
const particles = new ShaderParticles(500, scene);
particles.init();

// RENDERER

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
renderer.setAnimationLoop(animate);

renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

// CONTROLS

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

// HELPERS

const helpers = new DevHelpers(scene, pointLight);

function animate() {
    // cube animation
    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;

    // particles animation
    particles.update(clock);

    // update controls
    controls.update();

    if (helpers.stets) {
        helpers.stets.update();
    }

    renderer.render(scene, camera);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

onWindowResize();

window.addEventListener("resize", onWindowResize);

const devModeControl = document.getElementById("devModeControl");
if (devModeControl) {
    devModeControl.addEventListener("click", onDevCodeClick);
}
function onDevCodeClick() {
    if (helpers.stets) {
        helpers.unmount();
    } else {
        helpers.mount();
    }
}
