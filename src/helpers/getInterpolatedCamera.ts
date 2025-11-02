import * as THREE from 'three';
import { type TPoint, targetPoints } from '../constants/targetPoints.ts';

export function getInterpolatedCamera(scroll: number) {
    const keys = Object.keys(targetPoints)
        .map(Number)
        .sort((a, b) => a - b) as TPoint[];

    if (keys.length === 0) {
        throw new Error('targetPoints must contain at least one entry');
    }

    let prevKey: TPoint = keys[0];
    let nextKey: TPoint = keys.at(-1) || keys[0];

    // Find the nearest bounding keys
    for (let i = 0; i < keys.length - 1; i++) {
        if (scroll >= keys[i] && scroll <= keys[i + 1]) {
            prevKey = keys[i];
            nextKey = keys[i + 1];
            break;
        }
    }

    const progress = (scroll - prevKey) / (nextKey - prevKey);

    // Handle edge case where prevKey === nextKey
    if (prevKey === nextKey || !Number.isFinite(progress)) {
        return {
            pos: targetPoints[prevKey].pos.clone(),
            look: targetPoints[prevKey].look.clone(),
        };
    }

    return {
        pos: new THREE.Vector3().lerpVectors(
            targetPoints[prevKey].pos,
            targetPoints[nextKey].pos,
            progress,
        ),
        look: new THREE.Vector3().lerpVectors(
            targetPoints[prevKey].look,
            targetPoints[nextKey].look,
            progress,
        ),
    };
}
