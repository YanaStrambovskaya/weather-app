import { fetchWeatherData } from "../api/fetch.js";
import { getState } from "../state/initState.js";
import { updateThemeUI } from "./updateThemeUI.js";
import { updateUIHeader } from "./updateUIHeader.js";

export function loadWeatherUI() {
  const state = getState();

  updateThemeUI();
  updateUIHeader();

  if (state?.city) {
    fetchWeatherData(state.city);
  }
}
