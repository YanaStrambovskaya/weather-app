import { WEATHER } from "./constants.js";

export function getItemLocalStorage() {
  try {
    return JSON.parse(localStorage.getItem(WEATHER)) || {};
  } catch (err) {
    console.warn("Failed to parse tasks from localStorage", err);
    return {};
  }
}

export function setItemLocalStorage(data = {}) {
  localStorage.setItem(WEATHER, JSON.stringify(data));
}
