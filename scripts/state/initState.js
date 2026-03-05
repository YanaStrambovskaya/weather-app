import { setItemLocalStorage, getItemLocalStorage } from "../localStorage.js";
import { deepCopy } from "../helpers.js";

let weatherState = {
  city: null,
  todayHourlyForecast: null,
  restDaysForecast: null,
  current: null,
  currentTempMax: null,
  currentTempMin: null,
  theme: "blue",
  loading: false,
  error: false,
};
export function initState() {
  const localStorageState = getItemLocalStorage() || {};
  weatherState = { ...weatherState, ...localStorageState };
}

export function getState() {
  return deepCopy(weatherState);
}

export function updateStateProperties(propsToUpdate = {}) {
  const props = deepCopy(propsToUpdate);
  const weatherStateKeys = new Set(Object.keys(weatherState));

  for (const key of Object.keys(props)) {
    if (!weatherStateKeys.has(key)) {
      delete props[key];
      console.warn(`You try to update invalid property ${key}`);
    }
  }

  weatherState = { ...weatherState, ...props };

  setItemLocalStorage({ city: weatherState.city, theme: weatherState.theme });
}
