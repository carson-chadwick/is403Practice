// Random Pet Facts
const petFacts = [
  "Dogs' noses are wet to help absorb scent chemicals.",
  "Cats have five toes on their front paws but only four on their back paws.",
  "Parrots can mimic human speech and even learn simple words.",
  "A group of kittens is called a kindle.",
  "Goldfish can actually recognize human faces!",
];

document.getElementById("factBtn").addEventListener("click", () => {
  const randomFact = petFacts[Math.floor(Math.random() * petFacts.length)];
  document.getElementById("petFact").textContent = randomFact;
});

// Fun Adoption Button Interaction
const adoptBtn = document.getElementById("adoptBtn");
adoptBtn.addEventListener("click", () => {
  adoptBtn.textContent = "🎉 Yay! You adopted a friend!";
  adoptBtn.style.background = "#4CAF50";
  setTimeout(() => {
    adoptBtn.textContent = "🐶 Adopt Me!";
    adoptBtn.style.background = "#ff6600";
  }, 2000);
});
