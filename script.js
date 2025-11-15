const facts = [
  "Lidah manusia memiliki sekitar 10.000 papila pengecap.",
  "Gajah adalah satu-satunya mamalia yang tidak bisa melompat.",
  "Buah nanas dulu mahal karena proses pengawetan yang rumit pada abad ke-18.",
  "Lebah memiliki lima mata.",
  "Benda tercepat di alam semesta adalah partikel neutrino.",
  "Kucing dewasa tidak dapat merasakan rasa manis.",
  "Pisang secara botani adalah berry.",
  "Ikan paus biru adalah hewan paling keras suaranya.",
  "Mesir kuno punya dokter khusus untuk mata.",
  "Siput bisa tidur sampai 3 tahun.",
  "Kupu-kupu merasakan rasa dengan kakinya."
];

let lastIndex = -1;

function getRandomFact() {
  let index;
  do {
    index = Math.floor(Math.random() * facts.length);
  } while (index === lastIndex && facts.length > 1);
  lastIndex = index;
  return facts[index];
}

const factText = document.getElementById("factText");
const newFactBtn = document.getElementById("newFact");
const shareBtn = document.getElementById("share");

function showNewFact() {
  const next = getRandomFact();
  factText.classList.remove("fade-in");
  factText.style.opacity = 0;

  setTimeout(() => {
    factText.textContent = next;
    factText.classList.add("fade-in");
    factText.style.opacity = 1;
  }, 120);
}

newFactBtn.addEventListener("click", showNewFact);

document.addEventListener("DOMContentLoaded", () => {
  factText.textContent = getRandomFact();
});
