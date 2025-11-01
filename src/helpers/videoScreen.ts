import * as THREE from 'three';
import { MathUtils } from 'three';

export class VideoScreen {
    private readonly scene: THREE.Scene;
    public screen: THREE.Mesh | undefined;

    constructor(scene: THREE.Scene) {
        this.scene = scene;
        this.init();
    }

    init() {
        // VIDEO

        const video = document.createElement('video');
        video.src = '/videos/breath.mp4'; // 🔹 твой путь
        video.crossOrigin = 'anonymous';
        video.loop = true;
        video.muted = true;
        video.playsInline = true;
        video.autoplay = true;
        video.play().catch((err) => {
            console.warn('Video autoplay blocked:', err);
        });

        // Video texture

        const videoTexture = new THREE.VideoTexture(video);
        videoTexture.minFilter = THREE.LinearFilter;
        videoTexture.magFilter = THREE.LinearFilter;
        videoTexture.format = THREE.RGBFormat;

        const videoMaterial = new THREE.MeshBasicMaterial({
            map: videoTexture,
        });

        // Transparent box on the screen position

        const geometry = new THREE.PlaneGeometry(1.18, 0.65);
        const screen = new THREE.Mesh(geometry, videoMaterial);
        screen.position.set(-1.73, 0.2, 0.965);
        screen.rotateY(MathUtils.degToRad(90));

        this.scene.add(screen);
        this.screen = screen;
    }
}
