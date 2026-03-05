import { getState } from "../state/initState.js";
import { UI_ELEMS } from "./UI_elems.js";
import { getIcon, escapeHTML } from "../helpers.js";

export function updateUIRestDays() {
  const state = getState();

  if (
    !state.restDaysForecast ||
    !UI_ELEMS.restDays ||
    !UI_ELEMS.restDaysForecastContainer
  )
    return;
  UI_ELEMS.restDaysForecastContainer.hidden = false;

  UI_ELEMS.restDays.innerHTML = "";

  const fragment = document.createDocumentFragment();

  state.restDaysForecast.forEach((item, i) => {
    const div = document.createElement("div");
    div.classList.add("flex-equal-grow", "detailed-forecast__item");
    div.innerHTML = createHtml(item, i);
    fragment.append(div);
  });

  UI_ELEMS.restDays.append(fragment);
}

function createHtml(data) {
  if (!data) return "";
  const title = new Date(data.timestamp).toLocaleDateString("en-US", {
    weekday: "short",
  });
  const imgSrc = getIcon(data.icon) ?? "";
  const tempMin = data.tempMin;
  const tempMax = data.tempMax;
  return `
            <div class="flex flex-cross-axis-center">
              ${
                imgSrc
                  ? `<img class="detailed-forecast__icon" src="${escapeHTML(
                      imgSrc
                    )}" alt="${escapeHTML(title)} weather" />`
                  : ""
              }
              <div class="detailed-forecast__title">${escapeHTML(title)}</div>
            </div>
            <div class="detailed-forecast__degrees">
              <span class="highest">${escapeHTML(String(tempMax))} °</span>
              <span>/</span>
              <span class="lowest">${escapeHTML(String(tempMin))} °</span>
            </div>
        `;
}
