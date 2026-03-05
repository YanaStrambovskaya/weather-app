import { initLifeSearch } from "./initLifeSearch.js";
import { initState } from "./state/initState.js";
import { initThemeToggle } from "./initThemeToggle.js";
import { loadWeatherUI } from "./UI/loadWeatherUI.js";
import { initErrorMessageClose } from "./UI/updateErrorUI.js";

function initApp() {
  initState();
  initLifeSearch();
  initThemeToggle();
  initErrorMessageClose();
  loadWeatherUI();
}
document.addEventListener("DOMContentLoaded", initApp);
