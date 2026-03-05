import { updateUIHeader } from "./updateUIHeader.js";
import { updateUICurrent } from "./updateUICurrent.js";
import { updateUIHourly } from "./updateUIHourly.js";
import { updateUIRestDays } from "./updateUIRestDays.js";
import { getState } from "../state/initState.js";

export function updateUI() {
  const state = getState();

  if (state.current) {
    updateUICurrent();
  }
  if (Array.isArray(state.restDaysForecast) && state.restDaysForecast.length) {
    updateUIRestDays();
  }
  if (
    Array.isArray(state.todayHourlyForecast) &&
    state.todayHourlyForecast.length
  ) {
    updateUIHourly();
  }
  updateUIHeader();
}
