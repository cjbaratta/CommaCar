import { escapeHtml as h } from "./text.js";

export const guides = {
  checklist: ["used-car-buying-checklist-for-openpilot-shoppers", "Used car buying checklist"],
  compatibility: ["why-your-car-might-not-work-with-openpilot-a-friendly-guide-to-compatibility", "Why a car might not work with openpilot"],
  budget: ["best-budget-openpilot-cars-20000", "Best openpilot cars under $20,000"],
  electric: ["best-evs-under-30000-openpilot-2025", "Best EVs under $30,000"],
  id4: ["which-vw-id-4-years-work-with-openpilot", "Which VW ID.4 years work with openpilot?"],
  corolla: ["install-openpilot-toyota-corolla", "How to install openpilot on a Corolla"],
};

export function modelGuide({ make, model }) {
  if (make === "Volkswagen" && model === "ID.4") return guides.id4;
  if (make === "Toyota" && /^Corolla\b/.test(model)) return guides.corolla;
}

export function featuredGuide(state, results) {
  if (!results.length) return guides.compatibility;
  const specific = modelGuide(results[0]);
  if (specific && results.every(vehicle => modelGuide(vehicle) === specific)) return specific;
  if (state.evOnly) return guides.electric;
  if (state.maxPrice && Number(state.maxPrice) <= 20000) return guides.budget;
  return guides.checklist;
}

export function guideLink([slug, title], featured = false) {
  const label = featured ? '<span class="eyebrow">Featured guide</span>' : "";
  return `<a href="/blog/${h(slug)}" class="${featured ? "featured-guide" : "model-guide"}">
    <span>${label}<strong>${h(title)}</strong></span><span aria-hidden="true">→</span>
  </a>`;
}
