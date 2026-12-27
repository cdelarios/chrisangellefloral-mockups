// Shared by all three mockups. Prices are placeholders until Chris sets them.
const OCCASIONS = [
  { id: "friendship", name: "Friendship", color: "yellow" },
  { id: "love", name: "Love", color: "red" },
  { id: "else", name: "Everything else", color: "blue" },
];
const SIZES = [
  { id: "S", name: "Small" },
  { id: "M", name: "Medium" },
  { id: "L", name: "Large" },
];
const TIERS = ["$", "$$", "$$$"];
const PRICES = { S: [65, 85, 110], M: [95, 125, 160], L: [150, 195, 250] };

// Chris's sketch: a person beside the vase, so the size reads at a glance.
// The person stays the same size; the vase and its frame grow.
const ART = {
  S: { box: 130, fx: 44, vx: 88, vs: 0.62 },
  M: { box: 180, fx: 52, vx: 114, vs: 1.12 },
  L: { box: 250, fx: 58, vx: 160, vs: 1.9 },
};
function art(size) {
  const c = ART[size];
  return `<svg class="art" viewBox="0 0 ${c.box} ${c.box}" aria-hidden="true">
  <g fill="#fff" stroke="var(--line, #1437b8)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
    <g transform="translate(${c.fx} ${c.box})">
      <path d="M-24 0C-22-30-13-44-8-51a14 14 0 1 1 16 0C13-44 22-30 24 0Z"/>
      <path d="M-6-59q6 6 12 0" fill="none"/>
      <circle cx="-5" cy="-66" r="0.6"/><circle cx="5" cy="-66" r="0.6"/>
    </g>
    <path transform="translate(${c.vx} ${c.box}) scale(${c.vs})" d="M-22 0C-42-28-44-60-19-79L-27-92H27L19-79C44-60 42-28 22 0Z"/>
  </g>
</svg>`;
}

const occasion = (id) => OCCASIONS.find((o) => o.id === id);
const size = (id) => SIZES.find((s) => s.id === id);
const price = (sizeId, tier) => PRICES[sizeId][tier];

let bagCount = 0;
function addToBag() {
  bagCount += 1;
  document.querySelectorAll("[data-bag-count]").forEach((el) => (el.textContent = bagCount));
}
