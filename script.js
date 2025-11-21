const API = "http://localhost:5000"; // change to Render URL after deploy

const plantBtn = document.getElementById("plantBtn");
const resetBtn = document.getElementById("resetBtn");
const treeCountInput = document.getElementById("treeCount");
const forestArea = document.getElementById("forest-area");
const scoreDisplay = document.getElementById("score");

const plantSound = document.getElementById("plantSound");
const successSound = document.getElementById("successSound");

// 🌳 Total tree counter
let totalTrees = 0;
// 🌳 Plant Button
plantBtn.addEventListener("click", () => {
  let count = parseInt(treeCountInput.value);
  if (isNaN(count) || count < 1) count = 1;

  for (let i = 0; i < count; i++) {
    plantTree();
  }

  totalTrees += count;
  scoreDisplay.textContent = `Total Trees: ${totalTrees}`;
  plantSound.play();

  if (totalTrees >= 20) {
    document.getElementById("background").src = "images/Forest.jpg";
    successSound.play();
    alert("🎉 Great job! You've restored the forest! 🌳🌳🌳");
  }
});

// create and plant tree
function plantTree() {
  const tree = document.createElement("img");
  tree.src = "images/Tree.jpg";
  tree.classList.add("tree");

  // Random position inside forest area
  const forestWidth = forestArea.clientWidth - 60;
  const forestHeight = forestArea.clientHeight - 60;

  const x = Math.random() * forestWidth;
  const y = Math.random() * forestHeight;

  tree.style.left = `${x}px`;
  tree.style.top = `${y}px`;

  forestArea.appendChild(tree);
}

// 🌳 Reset Button
resetBtn.addEventListener("click", () => {
  forestArea.innerHTML = `<img id="background" src="images/Deforestation.jpg" alt="empty forest">`;
  totalTrees = 0;
  scoreDisplay.textContent = "Total Trees: 0";
});




