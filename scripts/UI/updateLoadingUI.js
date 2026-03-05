import { getState } from "../state/initState.js";
import { UI_ELEMS } from "./UI_elems.js";

export function updateLoadingUI() {
  try {
    const state = getState();
    if (state.loading) {
      UI_ELEMS.appContainer.classList.add("loading");
      return;
    }
    UI_ELEMS.appContainer.classList.remove("loading");
  } catch (err) {}
}
