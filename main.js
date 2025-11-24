import * as THREE from 'https://cdn.skypack.dev/three@0.150.0';
import { GLTFLoader } from 'https://cdn.skypack.dev/three-stdlib@2.21.8/loaders/GLTFLoader';
import { OrbitControls } from 'https://cdn.skypack.dev/three-stdlib@2.21.8/controls/OrbitControls';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a1a);
const camera = new THREE.PerspectiveCamera(60, innerWidth/innerHeight, .1, 1000);
camera.position.set(0, 2, 6);

const renderer = new THREE.WebGLRenderer({canvas: document.getElementById('canvas'), antialias: true});
renderer.setSize(innerWidth, innerHeight);

const light = new THREE.HemisphereLight(0xffffff, 0x444444, 1);
scene.add(light);

const loader = new GLTFLoader();
loader.load('https://raw.githubusercontent.com/loicbrnr/enchanted-nft-realm/main/public/forest.glb', gltf => scene.add(gltf.scene));

const nftData = [
  {name: "Potion magique", price: 5, desc: "Vole 30 s", pos: [-2,1,0]},
  {name: "Créature bleue", price: 10, desc: "Compagnon unique", pos: [2,1,0]}
];

const ray = new THREE.Raycaster(); const mouse = new THREE.Vector2();
const nftMeshes = [];

nftData.forEach(n => {
  const m = new THREE.Mesh(
    new THREE.BoxGeometry(.6,.6,.6),
    new THREE.MeshStandardMaterial({color: 0x00ff88, emissive: 0x00ff88, emissiveIntensity: .3})
  );
  m.position.set(n.pos[0], n.pos[1], n.pos[2]);
  m.userData = n;
  scene.add(m); nftMeshes.push(m);
});

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; controls.target.set(0,1,0);

const dialog = document.getElementById('dialog');
const dName = document.getElementById('dName');
const dPrice = document.getElementById('dPrice');
const dDesc = document.getElementById('dDesc');
const dBtn = document.getElementById('dBtn');

addEventListener('click', e => {
  mouse.x = (e.clientX/innerWidth)*2 - 1;
  mouse.y = -(e.clientY/innerHeight)*2 + 1;
  ray.setFromCamera(mouse, camera);
  const inter = ray.intersectObjects(nftMeshes);
  if (inter.length){
    const nft = inter[0].object.userData;
    dName.textContent = nft.name;
    dPrice.textContent = nft.price;
    dDesc.textContent = nft.desc;
    dialog.style.display = 'block';
  }
});
dBtn.onclick = () => alert("Mode TEST – ici tu mettras Stripe ou ton contrat plus tard.");

function animate(){
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();