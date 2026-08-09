import "./flipclock-card";

const VERSION = "1.0.0";

console.info(
  `%c FLIPCLOCK-CARD %c ${VERSION} `,
  "color: white; font-weight: 700; background: #455a64; padding: 2px 6px;",
  "color: #202124; font-weight: 700; background: #eceff1; padding: 2px 6px;",
);

window.customCards = window.customCards ?? [];
window.customCards.push({
  type: "flipclock-card",
  name: "Flipclock Card",
  description: "A theme-aware, drift-resistant flip clock.",
  preview: true,
});
