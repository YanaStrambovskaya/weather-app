import { UI_ELEMS } from "./UI/UI_elems.js";
import { updateStateProperties } from "./state/initState.js";
import { updateThemeUI } from "./UI/updateThemeUI.js";

export function initThemeToggle() {
  if (!UI_ELEMS.themeToggle) return;
  UI_ELEMS.themeToggle.addEventListener("click", themeToggle);
}

function themeToggle(e) {
  const clickedBtn = e.target.closest(".theme-toggle__btn[data-theme]");
  if (!clickedBtn) return;

  const newThemeClass = clickedBtn.dataset.theme;

  updateStateProperties({ theme: newThemeClass });
  updateThemeUI();
}
