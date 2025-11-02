import * as THREE from 'three';

const vertexShader = `
  uniform float uTime;
  attribute float aOpacity;
  varying float vOpacity;

  void main() {
    vec3 pos = position;
    pos.y += sin(uTime + pos.x) * 0.1; // moving up and down
    vOpacity = aOpacity;               // attribute opacity
    gl_PointSize = 6.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  varying float vOpacity;

  void main() {
    float dist = length(gl_PointCoord - 0.5);
    float alphaCircle = smoothstep(0.5, 0.0, dist); // soft circle edge
    float flicker = abs(sin(uTime * 2.0 + vOpacity * 10.0)); // flickering effect
    vec3 color = vec3(0.3, 0.7, 1.0); // color with glow
    gl_FragColor = vec4(color, alphaCircle * flicker * vOpacity);
  }
`;

export class ShaderParticles {
    private readonly count: number;
    private readonly scene: THREE.Scene;
    private positions: Float32Array | undefined;
    private aOpacity: Float32Array | undefined;
    private geometryOfPoint: THREE.BufferGeometry | undefined;
    private materialOfPoint: THREE.ShaderMaterial | undefined;
    private points: THREE.Points | undefined;

    constructor(count: number, scene: THREE.Scene) {
        this.count = count;
        this.scene = scene;
        this.init();
    }

    init() {
        this.positions = new Float32Array(this.count * 3);
        this.aOpacity = new Float32Array(this.count);

        for (let i = 0; i < this.count; i++) {
            this.positions[i * 3] = (Math.random() - 0.5) * 10;
            this.positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
            this.positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
            this.aOpacity[i] = Math.random();
        }

        this.geometryOfPoint = new THREE.BufferGeometry();
        this.geometryOfPoint.setAttribute(
            'position',
            new THREE.BufferAttribute(this.positions, 3),
        );
        this.geometryOfPoint.setAttribute(
            'aOpacity',
            new THREE.BufferAttribute(this.aOpacity, 1),
        );
        this.materialOfPoint = new THREE.ShaderMaterial({
            vertexShader,
            fragmentShader,
            transparent: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            uniforms: {
                uTime: { value: 0 },
            },
        });

        this.points = new THREE.Points(
            this.geometryOfPoint,
            this.materialOfPoint,
        );
        this.scene.add(this.points);
    }

    update(clock: THREE.Clock) {
        if (!this.geometryOfPoint || !this.materialOfPoint || !this.points) {
            return;
        }
        this.materialOfPoint.uniforms.uTime.value = clock.getElapsedTime();

        const opacities = this.geometryOfPoint.attributes.aOpacity.array;
        for (let i = 0; i < this.count; i++) {
            opacities[i] = (Math.sin(clock.elapsedTime * 2 + i) + 1) / 2;
        }
        this.geometryOfPoint.attributes.aOpacity.needsUpdate = true;
        this.points.rotation.y += 0.0005;
    }
}
