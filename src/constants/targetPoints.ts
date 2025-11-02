import * as THREE from 'three';
import {
    initialCameraXPosition,
    initialCameraYPosition,
    initialCameraZPosition,
} from './initialOptions.ts';

export type TPoint = 0 | 20 | 40 | 50 | 60 | 70 | 80 | 100;
export type TBannerPoint = 40 | 50 | 60 | 70 | 80;

export const targetPoints: Record<
    TPoint,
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
        look: new THREE.Vector3(-2.5, 0.5, 1),
    },
    40: {
        pos: new THREE.Vector3(-1.2, 0.32, 0.1),
        look: new THREE.Vector3(-2.45, 0.1, -3.2),
    },
    50: {
        pos: new THREE.Vector3(-0.98, 0.21, 0.1),
        look: new THREE.Vector3(0, 0.21, -3.07),
    },
    60: {
        pos: new THREE.Vector3(-0.12, 0.21, 0.21),
        look: new THREE.Vector3(1.15, 0.21, -3.27),
    },
    70: {
        pos: new THREE.Vector3(1.3, 0.32, 0.32),
        look: new THREE.Vector3(1.79, 0.21, -3.27),
    },
    80: {
        pos: new THREE.Vector3(2.17, 0, 0.32),
        look: new THREE.Vector3(3.2, 0.65, -3.24),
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

export const targetPointKeys = Object.keys(targetPoints).map(Number);

export const bannersPositionObject: Record<
    TBannerPoint,
    Record<'x' | 'y' | 'z', number>
> = {
    40: {
        x: -1.57,
        y: 0.08,
        z: -0.99,
    },
    50: {
        x: -0.57,
        y: 0.08,
        z: -0.99,
    },
    60: {
        x: 0.43,
        y: 0.08,
        z: -0.99,
    },
    70: {
        x: 1.43,
        y: 0.08,
        z: -0.99,
    },
    80: {
        x: 2.43,
        y: 0.08,
        z: -0.99,
    },
};
