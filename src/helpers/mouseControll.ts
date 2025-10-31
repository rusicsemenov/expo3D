import * as THREE from 'three';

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
				this.wheel.position += e.deltaY * 0.025;
				if (this.wheel.position > this.wheel.max) {
					this.wheel.position = 0;
				}
				if (this.wheel.position < 0) {
					this.wheel.position = this.wheel.max;
				}
			},
			{ passive: true }
		);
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
}
