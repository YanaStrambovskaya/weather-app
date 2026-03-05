import { UI_ELEMS } from "./UI_elems.js";
import { getState } from "../state/initState.js";

export function updateThemeUI() {
  try {
    const state = getState();
    if (!UI_ELEMS.appContainer || !UI_ELEMS.themeToggle) return;

    UI_ELEMS.appContainer.dataset.theme = state.theme;

    UI_ELEMS.themeToggle
      .querySelectorAll(".theme-toggle__btn[data-theme]")
      .forEach((btn) => {
        if (btn.dataset.theme === state.theme) {
          btn.setAttribute("aria-pressed", "true");
        } else {
          btn.setAttribute("aria-pressed", "false");
        }
      });
  } catch (err) {
    console.warn(err);
  }
}
