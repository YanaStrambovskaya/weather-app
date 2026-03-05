import { getState } from "../state/initState.js";
import { UI_ELEMS } from "./UI_elems.js";

export function updateUIHeader() {
  const state = getState();
  if (UI_ELEMS.cityName) {
    UI_ELEMS.cityName.textContent = state.city ? state.city : "Select a city";
  }

  const timestamp = state.current?.timestamp;
  if (UI_ELEMS.dateText && timestamp) {
    const formatedDate = new Date(timestamp).toLocaleDateString("en-US", {
      month: "long",
      weekday: "long",
      day: "numeric",
    });

    UI_ELEMS.dateText.textContent = formatedDate;
  }
}
