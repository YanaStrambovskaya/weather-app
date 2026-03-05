import { getState } from "../state/initState.js";
import { UI_ELEMS } from "./UI_elems.js";
import { capitalizeFirstLetter } from "../helpers.js";
import { getIcon } from "../helpers.js";

export function updateUICurrent() {
  const state = getState();
  if (!state.current || !UI_ELEMS.currentContainer) return;
  UI_ELEMS.currentContainer.hidden = false;
  renderIcon(state);
  renderTemperature(state);
  renderDescription(state);
  renderHighestValue(state);
  renderLowestValue(state);
}

function renderIcon(state) {
  if (!UI_ELEMS.currentIcon) return;
  const iconSrc = getIcon(state.current.weatherIcon, 4);
  UI_ELEMS.currentIcon.src = iconSrc;
  UI_ELEMS.currentIcon.alt = state.current.weatherDesc || "Weather icon";
}

function renderTemperature(state) {
  if (!UI_ELEMS.currentTemp) return;
  UI_ELEMS.currentTemp.textContent = state.current.temp + " °";
}
function renderDescription(state) {
  if (!UI_ELEMS.currentDesc) return;
  UI_ELEMS.currentDesc.textContent = capitalizeFirstLetter(
    state.current.weatherDesc
  );
}
function renderHighestValue(state) {
  if (!UI_ELEMS.highestValue) return;
  UI_ELEMS.highestValue.textContent =
    state.currentTempMax != null ? `${state.currentTempMax} °` : "";
}
function renderLowestValue(state) {
  if (!UI_ELEMS.lowestValue) return;
  UI_ELEMS.lowestValue.textContent =
    state.currentTempMin != null ? `${state.currentTempMin} °` : "";
}
