import { UI_ELEMS } from "./UI_elems.js";

export function cleanUISearch() {
  if (!UI_ELEMS.searchInput || !UI_ELEMS.searchResults) return;
  UI_ELEMS.searchInput.value = "";
  UI_ELEMS.searchResults.innerHTML = "";
  UI_ELEMS.searchResults.hidden = true;
}
