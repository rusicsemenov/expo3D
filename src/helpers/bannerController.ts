import { gsap } from 'gsap';
import * as THREE from 'three';

const vertexShader = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

const fragmentShader = `
    uniform vec3 color1;
    uniform vec3 color2;
    uniform float uOpacity;
    varying vec2 vUv;
    void main() {
      float alpha = (1.0 - vUv.y) * uOpacity;
      vec3 color = mix(color1, color2, vUv.y);
      gl_FragColor = vec4(color, alpha);
    }
  `;

type TPosition = {
    x: number;
    y: number;
    z: number;
};

export type TBannerMesh = THREE.Mesh<
    THREE.PlaneGeometry,
    THREE.ShaderMaterial
> & {
    targetPoint?: number;
};

export class BannerController {
    private readonly position: TPosition;
    private readonly size: { width: number; height: number } = {
        width: 0.96,
        height: 1.88,
    };
    private readonly scene: THREE.Scene;
    public readonly targetPoint: number = 0;
    public plane: TBannerMesh | undefined;
    public active: boolean = false;
    private opacityTween?: gsap.core.Tween;

    constructor(scene: THREE.Scene, position: TPosition, targetPoint: number) {
        this.position = position;
        this.scene = scene;
        this.targetPoint = targetPoint;
        this.init();
    }

    init() {
        const planeGeometry = new THREE.PlaneGeometry(
            this.size.width,
            this.size.height,
        );
        const planeMaterial = new THREE.ShaderMaterial({
            transparent: true,
            uniforms: {
                color1: { value: new THREE.Color(0xffffff) },
                color2: { value: new THREE.Color(0xffffff) },
                uOpacity: { value: 0 },
            },
            vertexShader,
            fragmentShader,
        });

        const plane = new THREE.Mesh(
            planeGeometry,
            planeMaterial,
        ) as TBannerMesh;

        plane.name = 'plane';
        plane.targetPoint = this.targetPoint;
        plane.position.set(this.position.x, this.position.y, this.position.z);
        this.scene.add(plane);
        this.plane = plane;
    }

    makeActive() {
        if (!this.plane) {
            return;
        }

        this.opacityTween?.kill();
        this.opacityTween = gsap.to(this.plane.material.uniforms.uOpacity, {
            value: 0.4,
            duration: 0.5,
            ease: 'power2.out',
        });

        this.active = true;
    }

    makeInactive() {
        if (!this.plane || !this.active) {
            return;
        }

        this.opacityTween?.kill();
        this.opacityTween = gsap.to(this.plane.material.uniforms.uOpacity, {
            value: 0,
            duration: 0.5,
            ease: 'power2.out',
        });

        this.active = false;
    }
}
