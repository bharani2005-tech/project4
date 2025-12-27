//Import the THREE.js library
import * as THREE from "https://cdn.skypack.dev/three@0.129.0/build/three.module.js";
// To allow for the camera to move around the scene
import { OrbitControls } from "https://cdn.skypack.dev/three@0.129.0/examples/jsm/controls/OrbitControls.js";
// To allow for importing the .gltf file
import { GLTFLoader } from "https://cdn.skypack.dev/three@0.129.0/examples/jsm/loaders/GLTFLoader.js";
// allow to create animation in camera position
import TWEEN from "https://cdn.jsdelivr.net/npm/@tweenjs/tween.js@18.5.0/dist/tween.esm.js";

let canvasform = document.getElementById('dCanvas');
let width = canvasform.offsetWidth;
let height =  canvasform.offsetHeight;

//Create a Three.JS Scene
const scene = new THREE.Scene();
//create a new camera with positions and angles
const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);

//Keep the 3D object on a global variable so we can access it later
let object;
// Flag to control rotation
let autoRotate = true;

//OrbitControls allow the camera to move around the scene
let controls;

//Instantiate a loader for the .gltf file
const loader = new GLTFLoader();
//Load the file
loader.load(
  'porsche_911_gt2_rs_996/scene.gltf',
  function (gltf) {
    object = gltf.scene;
    scene.add(object);
  }
);

//Instantiate a new renderer and set its size
const renderer = new THREE.WebGLRenderer({ alpha: true });
renderer.setSize(width, height); 
document.getElementById("dCanvas").appendChild(renderer.domElement);

//Set how far the camera will be from the 3D model
camera.position.set(5, 0, 1);

//Add lights
let ambientLight = new THREE.AmbientLight(0x404040,1);
scene.add(ambientLight);
let directionalLight = new THREE.DirectionalLight(0xffffff,1);
directionalLight.position.set(0,1,0);
directionalLight.castShadow = true;
scene.add(directionalLight);
let light = new THREE.PointLight(0xc4c4c4,10);
light.position.set(0,300,500);
scene.add(light);
let light2 = new THREE.PointLight(0xc4c4c4,10);
light2.position.set(500,100,0);
scene.add(light2);
let light3 = new THREE.PointLight(0xc4c4c4,10);
light3.position.set(0,100,-500);
scene.add(light3);
let light4 = new THREE.PointLight(0xc4c4c4,10);
light4.position.set(-500,300,500);
scene.add(light4);

//Camera controls
controls = new OrbitControls(camera, renderer.domElement);

//Render loop
function animate() {
  requestAnimationFrame(animate);
  if (object && autoRotate) {
    object.rotation.y += 0.003; // Slow rotation speed
  }
  renderer.render(scene, camera);

  TWEEN.update();
}
animate();

//Responsive resize
window.addEventListener("resize", function () {
  width = canvasform.offsetWidth;
  height =  canvasform.offsetHeight;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
});

// Show more logic
let btnshowmore = document.getElementById('showmore');
let slider = document.querySelector('.slider');

function runCamera(x,y,z) {
    const targetPosition = new THREE.Vector3(x, y, z); 
    const duration = 1200;

    const tween = new TWEEN.Tween(camera.position)
        .to(targetPosition, duration)
        .easing(TWEEN.Easing.Quadratic.InOut) 
        .onUpdate(() => {
            camera.lookAt(scene.position); 
            renderer.render(scene, camera);
        })
        .start();
}

let statusContent = 'contentOne';
btnshowmore.onclick = () => {
    slider.classList.remove('contentOneAction');
    slider.classList.remove('contentTwoAction');

    switch (statusContent) {
        case 'contentOne':
            autoRotate = false; // Stop rotating
            runCamera(3, 0, 1);
            statusContent = 'contentTwo';
            slider.classList.add('contentTwoAction');
            break;
        case 'contentTwo':
            runCamera(2, 3, 1);
            statusContent = 'fullScreen';
            break;
        case 'fullScreen':
            autoRotate = true; // Resume rotation
            runCamera(5, 0, 1);
            slider.classList.add('contentOneAction');
            statusContent = 'contentOne';
            break;
        default:
            break;
    }
}
