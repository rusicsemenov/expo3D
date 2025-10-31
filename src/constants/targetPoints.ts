import * as THREE from "three";
import {
    initialCameraXPosition,
    initialCameraYPosition,
    initialCameraZPosition,
} from "./initialOptions.ts";

export const targetPoints: Record<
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
