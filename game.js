let scene, camera, renderer;
let currentTest = 0;
let currentQuestion = 0;
let questions = [];

// Ses dosyaları (internet üzerinden veya klasörde mp3)
const correctSound = new Audio("https://www.soundjay.com/buttons/sounds/button-4.mp3");
const wrongSound = new Audio("https://www.soundjay.com/buttons/sounds/button-10.mp3");

async function loadQuestions() {
  const res = await fetch("sorular.json");
  questions = await res.json();
  showQuestion();
}

function init3D() {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
  renderer = new THREE.WebGLRenderer({canvas:document.getElementById("gameCanvas")});
  renderer.setSize(window.innerWidth, window.innerHeight);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(100,100),
    new THREE.MeshLambertMaterial({color:0x55aa55})
  );
  ground.rotation.x = -Math.PI/2;
  scene.add(ground);

  const light = new THREE.DirectionalLight(0xffffff,1);
  light.position.set(10,20,10);
  scene.add(light);

  for(let i=0;i<200;i++){
    const flower = new THREE.Mesh(
      new THREE.CylinderGeometry(0.1,0.1,0.5,6),
      new THREE.MeshLambertMaterial({color: Math.random()*0xffffff})
    );
    flower.position.set((Math.random()-0.5)*50,0.25,(Math.random()-0.5)*50);
    scene.add(flower);
  }

  camera.position.set(0,5,10);
  animate();
}

function animate() {
  requestAnimationFrame(animate);
  camera.position.x = Math.sin(Date.now()*0.0005)*10;
  camera.position.z = Math.cos(Date.now()*0.0005)*10;
  camera.lookAt(0,0,0);
  renderer.render(scene, camera);
}

function showQuestion() {
  if (!questions[currentTest] || !questions[currentTest][currentQuestion]) {
    document.getElementById("question").innerText = "🎉 Tüm soruları bitirdin!";
    document.getElementById("answers").innerHTML = "";
    return;
  }

  const q = questions[currentTest][currentQuestion];
  document.getElementById("question").innerText = q.soru;
  const answersDiv = document.getElementById("answers");
  answersDiv.innerHTML = "";

  q.cevaplar.forEach((cevap,i)=>{
    const btn = document.createElement("button");
    btn.innerText = cevap;
    btn.onclick = ()=>{
      if(i===q.dogru){
        correctSound.play();  // Doğru cevaptaki ses
      } else {
        wrongSound.play();    // Yanlış cevaptaki ses
      }
      currentQuestion++;
      showQuestion();
    };
    answersDiv.appendChild(btn);
  });
}

init3D();
loadQuestions();