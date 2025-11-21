const API = "http://localhost:5000"; // change to Render URL after deploy

const plantBtn = document.getElementById("plantBtn");
const treeCountInput = document.getElementById("treeCount");
const forestArea = document.getElementById("forest-area");
const scoreDisplay = document.getElementById("score");

const plantSound = document.getElementById("plantSound");
const successSound = document.getElementById("successSound");

// Load initial state
window.addEventListener("DOMContentLoaded", async () => {
  const res = await fetch(`${API}/count`);
  const data = await res.json();
  scoreDisplay.textContent = `Total Trees: ${data.trees}`;
});

// Plant trees
plantBtn.addEventListener("click", async () => {
  let count = parseInt(treeCountInput.value);
  if (isNaN(count) || count < 1) count = 1;

  const res = await fetch(`${API}/plant_tree`, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({count})
  });
  const data = await res.json();

  scoreDisplay.textContent = `Total Trees: ${data.trees}`;

  // Render trees visually
  for (let i = 0; i < count; i++) {
    plantTree();
  }

  plantSound.play();

  // Milestones → add rabbits
  if (data.newlyReached.length > 0) {
    successSound.play();
    alert(`🎉 Milestone reached! Rabbits added: ${data.newlyReached.length}`);
    data.newlyReached.forEach(() => {
      const rabbit = document.createElement("img");
      rabbit.src = "images/Rabbit.jpg";
      rabbit.classList.add("tree"); // reuse CSS animation
      forestArea.appendChild(rabbit);
    });
  }

  // Final restoration check
  if (data.trees >= 20) {
    const bg = document.getElementById("background");
    if (bg) bg.src = "images/Forest.jpg";
    successSound.play();
    alert("🎉 Great job! You've restored the forest! 🌳🌳🌳");
  }
});

function plantTree() {
  const tree = document.createElement("img");
  tree.src = "images/Tree.jpg";
  tree.classList.add("tree");

  const forestWidth = forestArea.clientWidth - 60;
  const forestHeight = forestArea.clientHeight - 60;
  const x = Math.random() * forestWidth;
  const y = Math.random() * forestHeight;

  tree.style.left = `${x}px`;
  tree.style.top = `${y}px`;

  forestArea.appendChild(tree);
}