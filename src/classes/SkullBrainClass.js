import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader'
import * as THREE from 'three'

class SkullBrain {
    constructor() {
        this.bind()
        this.modelLoader = new GLTFLoader()
        this.texLoader = new THREE.TextureLoader()
    }

    init(scene) {
        this.scene = scene

        const gTex = this.texLoader.load('./assets/textures/grayMetal.png')
        const bTex = this.texLoader.load('./assets/textures/blackMetal.png')
        const eTex = this.texLoader.load('./assets/textures/red eye.jpg')

        this.gMatCap = new THREE.MeshMatcapMaterial({
            matcap: gTex,
            transparent: true,
            opacity: 0.7,
            depthWrite: false
        })
        this.bMatCap = new THREE.MeshMatcapMaterial({
            matcap: bTex,
            // transparent: false,
            // opacity: 0.6,
            // depthWrite: false
        })
        this.eMatCap = new THREE.MeshMatcapMaterial({
            matcap: eTex,
            // transparent: false,
            // opacity: 0.6,
            // depthWrite: false
        })

    this.modelLoader.load('./assets/models/humanSkull.glb', (glb) => {
    glb.scene.traverse(child => {

        if (child.isMesh) {

            if (child.name === "Brain") {
                child.material = this.bMatCap
            }

            if (child.name === "shape" || child.name === "shape_1") {
                child.material = this.gMatCap
                // child.material = new THREE.MeshNormalMaterial({
                //     wireframe: true,
                // }
                // )
            }
        }
        console.log(child)
    })
    this.scene.add(glb.scene)
})

    const sphereGeom = new THREE.IcosahedronGeometry(0.4, 3,)
    const sphereMat = this.eMatCap

    const sphere = new THREE.Mesh(sphereGeom, sphereMat)
    sphere.position.set(-0.7, 0.7, 0.7)

    this.scene.add(sphere)

    const sphere2 = sphere.clone()
    sphere2.position.set(0.7, 0.7, 0.7)

    this.scene.add(sphere2)

    }


    update() {
    }

    bind() {

    }
}

const _instance = new SkullBrain()
export default _instance