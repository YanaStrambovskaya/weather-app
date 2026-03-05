import { getState } from "../state/initState.js";
import { UI_ELEMS } from "./UI_elems.js";
import { escapeHTML } from "../helpers.js";

export function initErrorMessageClose() {
  if (!UI_ELEMS.errorContainer) return;
  UI_ELEMS.errorContainer.addEventListener("click", function (e) {
    const closeBtn = e.target.closest(".close-btn");
    if (closeBtn) {
      updateStateProperties({ error: false });
      updateErrorUI();
    }
  });
}
export function updateErrorUI() {
  const state = getState();
  if (state.error === false) {
    cleanErrorUI();
    return;
  }
  const errorMessage = state.error || "";
  showErrorUI(errorMessage);
}

function showErrorUI(errorMessage = "") {
  if (!UI_ELEMS.errorContainer) return;

  UI_ELEMS.errorContainer.hidden = false;
  UI_ELEMS.errorContainer.innerHTML = `
    <div class="errorText">
      <button type="button" class="close-btn">&times;</button>
      <p>${escapeHTML(errorMessage)}</p>
    </div>`;
}

function cleanErrorUI() {
  if (!UI_ELEMS.errorContainer) return;

  UI_ELEMS.errorContainer.hidden = true;
  UI_ELEMS.errorContainer.textContent = "";
}
