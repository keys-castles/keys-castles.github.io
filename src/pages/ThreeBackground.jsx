import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/Addons.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

export default function ThreeBackground() {
    const mountRef = useRef(null);

    useEffect(() => {
        const container = mountRef.current;
        if (!container) return;

        let isMounted = true;
        let loadedModel = null;

        const renderer = new THREE.WebGLRenderer();
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.appendChild(renderer.domElement);

        const scene =  new THREE.Scene();
        scene.background = new THREE.Color( 0x000000 );

        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.set(2.5, 0.05, -1.5);
        camera.lookAt(0, 1.5, 0);

        const loader = new GLTFLoader();
        loader.setMeshoptDecoder(MeshoptDecoder);

        const getRandomDecimal = (min, max) => Math.random() * (max-min) + min;

        const light = new THREE.HemisphereLight(0xfffffb, 0x080820, 2);
        scene.add(light);

        // dodecahedron
        const geometryD = new THREE.DodecahedronGeometry(0.4);
        const edges = new THREE.EdgesGeometry(geometryD, 1);
        const materialD = new THREE.LineBasicMaterial({color: 0xffffff, linewidth: 2});
        const dodecahedron = new THREE.LineSegments(edges, materialD);
        scene.add(dodecahedron);
        dodecahedron.position.set(0, 3, 0);

        // dots
        const geometryDots = new THREE.SphereGeometry(0.02, 16, 16);
        const dotMaterial = new THREE.MeshBasicMaterial({color: 0xffa630, wireframe: false});
        const dotArray = [];
        const dotThetas = [];
        const dotPhis = [];
        const dotCount = 50;


        for (let i = 0; i < dotCount; i++){
            const dot = new THREE.Mesh(geometryDots, dotMaterial);
            scene.add(dot)

            let theta = Math.floor(getRandomDecimal(0, 360)) * (Math.PI / 180);
            let phi = Math.floor(getRandomDecimal(0, 360)) * (Math.PI / 180);

            const xdot = 0.5 * Math.sin(phi) * Math.cos(theta);
            const ydot =  0.5 * Math.cos(phi) + 3;
            const zdot = 0.5 * Math.sin(phi) * Math.sin(theta);

            dot.position.set(xdot, ydot, zdot);
            
            dotArray.push(dot);
            dotThetas.push(theta);
            dotPhis.push(phi);
        }

        // mountain
        loader.load('/mountain_alpine_style_gltf/model-optimized.glb', (gltf) => {
            if (!isMounted) {
                disposeObject(gltf.scene);
                return;
            }
            loadedModel = gltf.scene;
            scene.add(loadedModel);
        })

        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };
        window.addEventListener('resize', handleResize);

        let animationFrameId;
        const animate = () => {
            animationFrameId = requestAnimationFrame(animate);

            dodecahedron.rotation.y += 0.01;
            for (let i = 0; i < dotCount; i++){
                dotPhis[i] = dotPhis[i] - (Math.PI / 180);

                const xdot = 0.6 * Math.sin(dotPhis[i]) * Math.cos(dotThetas[i]);
                const ydot = 0.6 * Math.cos(dotPhis[i]) + 3;
                const zdot = 0.6 * Math.sin(dotPhis[i]) * Math.sin(dotThetas[i]);

                dotArray[i].position.set( xdot, ydot, zdot );
            }

            renderer.render(scene, camera);
        };
        animate();

        function disposeObject(obj) {
            obj.traverse((child) => {
                if (child.isMesh) {
                    if (child.geometry) child.geometry.dispose();
                    if (child.material) {
                        const materials = Array.isArray(child.material) ? child.material : [child.material];
                        materials.forEach((mat) => {
                          // Dispose any textures attached to the material (map, normalMap, roughnessMap, etc.)
                          Object.values(mat).forEach((value) => {
                            if (value && typeof value.dispose === 'function') {
                              value.dispose();
                            }
                          });
                          mat.dispose();
                        });
                    }
                }
            });
        }

        return () => {
            isMounted = false;
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', handleResize);

            geometryD.dispose();
            edges.dispose();
            materialD.dispose();
            geometryDots.dispose();
            dotMaterial.dispose();

            if (loadedModel) {
                scene.remove(loadedModel);
                disposeObject(loadedModel);
            }

            if (container.contains(renderer.domElement)){
                container.removeChild(renderer.domElement);
            }
            renderer.dispose();
        };
    }, []);

    return (
        <div
            ref={mountRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                zIndex: -1,
                pointerEvents: 'none',
            }}
        />
    );
}