import { getState } from "../state/initState.js";
import { UI_ELEMS } from "./UI_elems.js";
import { getIcon, escapeHTML } from "../helpers.js";

export function updateUIHourly() {
  const state = getState();

  if (
    !state.todayHourlyForecast ||
    !UI_ELEMS.todayHourlyForecastContainer ||
    !UI_ELEMS.todayHourlyForecast
  )
    return;
  UI_ELEMS.todayHourlyForecastContainer.hidden = false;

  UI_ELEMS.todayHourlyForecast.innerHTML = "";

  const fragment = document.createDocumentFragment();

  state.todayHourlyForecast.forEach((item) => {
    const div = document.createElement("div");
    div.innerHTML = createHtml(item);
    div.classList.add("flex-equal-grow", "detailed-forecast__item");
    fragment.append(div);
  });

  UI_ELEMS.todayHourlyForecast.append(fragment);
}

function createHtml(data) {
  if (!data) return "";
  const hours = new Date(data.timestamp).toLocaleTimeString("en-US", {
    hour: "numeric",
    hour12: true,
  });
  const title = hours;
  const imgSrc = getIcon(data.icon) || "";
  const temp = data.temp;
  const html = `
          <div class="detailed-forecast__title">${escapeHTML(title)}</div>
          ${
            imgSrc
              ? `<img class="detailed-forecast__icon" src="${escapeHTML(
                  imgSrc
                )}" alt="${escapeHTML(title)} weather" />`
              : ""
          }
          <div class="detailed-forecast__degrees">${escapeHTML(
            String(temp)
          )} °</div>
      `;
  return html;
}
