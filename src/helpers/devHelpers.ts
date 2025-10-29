import * as THREE from "three";
import Stats from "three/examples/jsm/libs/stats.module.js";

export class DevHelpers {
    public stets: Stats | undefined;
    private readonly scene: THREE.Scene;
    private readonly pointLight: THREE.PointLight | undefined;
    private axesHelper: THREE.AxesHelper | undefined;
    private gridHelper: THREE.GridHelper | undefined;
    private pointLightHelper: THREE.PointLightHelper | undefined;

    constructor(scene: THREE.Scene, pointLight?: THREE.PointLight) {
        this.scene = scene;
        this.pointLight = pointLight;
    }

    mount() {
        this.axesHelper = new THREE.AxesHelper(5);
        this.scene.add(this.axesHelper);

        this.gridHelper = new THREE.GridHelper(10, 10);
        this.scene.add(this.gridHelper);

        if (this.pointLight) {
            this.pointLightHelper = new THREE.PointLightHelper(
                this.pointLight,
                0.1,
            );
            this.scene.add(this.pointLightHelper);
        }

        this.stets = new Stats();
        document.body.appendChild(this.stets.dom);
    }

    unmount() {
        this.stets?.dom.remove();
        if (this.axesHelper) this.scene.remove(this.axesHelper);
        if (this.gridHelper) this.scene.remove(this.gridHelper);
        if (this.pointLightHelper) this.scene.remove(this.pointLightHelper);
        this.stets = undefined;
    }

    // convenience getter with correct spelling
    get stats(): Stats | undefined {
        return this.stets;
    }
}
