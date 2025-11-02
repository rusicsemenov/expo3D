import * as THREE from 'three';

const size = 75;
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 10);
camera.position.set(0, 0, 6);

const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
});
renderer.setSize(size, size);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.domElement.id = 'sphereCanvas';

const parentElement = document.getElementById('info-panel');
if (parentElement) {
    parentElement.prepend(renderer.domElement);
}

const count = 800;
const radius = 2;
const positions = new Float32Array(count * 3);
const aPhase = new Float32Array(count);

for (let i = 0; i < count; i++) {
    // uniformly distributed points on a sphere
    const theta = Math.acos(THREE.MathUtils.randFloatSpread(2)); // [0..π]
    const phi = Math.random() * Math.PI * 2;

    positions[i * 3] = radius * Math.sin(theta) * Math.cos(phi);
    positions[i * 3 + 1] = radius * Math.cos(theta);
    positions[i * 3 + 2] = radius * Math.sin(theta) * Math.sin(phi);

    aPhase[i] = Math.random() * Math.PI * 2;
}

const geometry = new THREE.BufferGeometry();
geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
geometry.setAttribute('aPhase', new THREE.BufferAttribute(aPhase, 1));

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;

  attribute float aPhase;
  varying float vGlow;

  void main() {
    vec3 pos = position;

    // pulsation effect
    float pulse = sin(uTime * 2.0 + aPhase) * 0.08;
    pos += normalize(pos) * pulse;

    // position of point
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // pointe size attenuation
    float distAtten = 1.0 / max(0.1, -mvPosition.z);
    gl_PointSize = uSize * uPixelRatio * distAtten;

    // glow factor
    vGlow = 0.6 + 0.4 * sin(uTime * 3.0 + aPhase * 2.0);
  }
`;

const fragmentShader = /* glsl */ `
  varying float vGlow;

  void main() {
    // size of point sprite
    float dist = length(gl_PointCoord - 0.5);
    float alpha = smoothstep(0.5, 0.0, dist); // soft edge
    vec3 color = vec3(0.3, 0.7, 1.0) * vGlow; // color with glow
    gl_FragColor = vec4(color, alpha * vGlow);
  }
`;

const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    uniforms: {
        uTime: { value: 0 },
        uSize: { value: 16 },
        uPixelRatio: { value: Math.min(devicePixelRatio, 2) },
    },
});

const points = new THREE.Points(geometry, material);
scene.add(points);

const clock = new THREE.Clock();
function animate() {
    const t = clock.getElapsedTime();
    material.uniforms.uTime.value = t;

    points.rotation.y = t * 0.15;
    points.rotation.x = Math.sin(t * 0.2) * 0.2;

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
}
animate();
