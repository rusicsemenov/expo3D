import * as THREE from 'three';
import { targetPointKeys } from '../constants/targetPoints.ts';

export class MouseControl {
    public mouse: THREE.Vector2 = new THREE.Vector2(0, 0);
    public prevMouse: THREE.Vector2 = new THREE.Vector2(0, 0);
    public wheel: { position: number; max: number } = { position: 0, max: 100 };

    constructor() {
        this.init();
    }

    init() {
        this.savePosition();

        document.addEventListener('mousemove', (e) => {
            this.savePosition();
            this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
            this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
        });

        document.addEventListener(
            'wheel',
            (e) => {
                this.updateWheel(e.deltaY);
            },
            { passive: true },
        );

        let touchStartY = 0;
        let touchEndY = 0;

        document.addEventListener(
            'touchstart',
            (e) => {
                touchStartY = e.touches[0].clientY;
            },
            { passive: true },
        );

        document.addEventListener(
            'touchmove',
            (e) => {
                touchEndY = e.touches[0].clientY;
                const deltaY = touchStartY - touchEndY;
                this.updateWheel(deltaY * 1.5);
                touchStartY = touchEndY;

                // Prevent scrolling the page. because it can make with page reloading on some mobile browsers.
                e.preventDefault();
            },
            { passive: false },
        );
    }

    updateWheel(deltaY: number) {
        this.wheel.position += deltaY * 0.025;

        if (this.wheel.position > this.wheel.max) {
            this.wheel.position = 0;
        }
        if (this.wheel.position < 0) {
            this.wheel.position = this.wheel.max;
        }
    }

    get isTheSamePosition(): boolean {
        return (
            this.prevMouse.x === this.mouse.x &&
            this.prevMouse.y === this.mouse.y
        );
    }

    savePosition() {
        this.prevMouse = this.mouse.clone();
    }

    get getCurrentPositionIndex(): number {
        const normalizedPosition = this.wheel.position % this.wheel.max;
        const currentIndex = targetPointKeys.findIndex(
            (key) => key > normalizedPosition,
        );
        return currentIndex > 0 ? currentIndex - 1 : 0;
    }

    setNextPosition() {
        const nextIndex =
            (this.getCurrentPositionIndex + 1) % targetPointKeys.length;
        this.wheel.position = targetPointKeys[nextIndex];
    }

    setPreviousPosition() {
        const currentIndex = this.getCurrentPositionIndex;
        const nextIndex =
            currentIndex === 0 || currentIndex === targetPointKeys.length
                ? targetPointKeys.length - 2
                : currentIndex - 1;
        this.wheel.position = targetPointKeys[nextIndex];
    }

    setWheelPosition(position: number) {
        this.wheel.position = position;
        if (this.wheel.position > this.wheel.max) {
            this.wheel.position = 0;
        }
        if (this.wheel.position < 0) {
            this.wheel.position = this.wheel.max;
        }
    }
}
