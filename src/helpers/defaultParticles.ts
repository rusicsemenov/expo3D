import * as THREE from "three";

export class DefaultParticles {
    private readonly count: number;
    private readonly scene: THREE.Scene;
    private particles: THREE.Points | undefined;
    private positions: Float32Array | undefined;
    private geometryOfPoint: THREE.BufferGeometry | undefined;

    constructor(count: number, scene: THREE.Scene) {
        this.count = count;
        this.scene = scene;
    }

    init() {
        this.positions = new Float32Array(this.count * 3);
        for (let i = 0; i < this.count * 3; i++) {
            this.positions[i] = (Math.random() - 0.5) * 10; // случайные позиции
        }

        this.geometryOfPoint = new THREE.BufferGeometry();
        this.geometryOfPoint.setAttribute(
            "position",
            new THREE.BufferAttribute(this.positions, 3),
        );

        const textureLoader = new THREE.TextureLoader();
        const particleTexture = textureLoader.load(
            "/textures/particle.png",
            () => {
                console.log("Texture loaded successfully");
            },
            (...props) => {
                console.log("Loading texture:", ...props);
            },
            (e) => {
                console.log("Error loading texture:", e);
            },
        );

        const materialOfPoint = new THREE.PointsMaterial({
            map: particleTexture,
            color: 0xffaa33,
            size: 0.1,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending, // эффект свечения
            depthWrite: false,
        });

        this.particles = new THREE.Points(
            this.geometryOfPoint,
            materialOfPoint,
        );
        this.scene.add(this.particles);
    }

    update(clock: THREE.Clock) {
        if (!this.geometryOfPoint || !this.particles) {
            return;
        }

        const positions = this.geometryOfPoint.attributes.position.array;

        for (let i = 0; i < this.count; i++) {
            const base = i * 3;
            positions[base + 1] +=
                Math.abs(Math.sin(clock.elapsedTime + i)) * 0.002; // только вверх

            if (positions[base + 1] > 5) {
                positions[base + 1] = -2; // начинаем заново снизу
            }
        }
        this.geometryOfPoint.attributes.position.needsUpdate = true;
        // this.particles.rotation.y += 0.001;
    }
}
