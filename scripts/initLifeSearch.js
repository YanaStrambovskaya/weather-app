import { UI_ELEMS } from "./UI/UI_elems.js";
import { fetchWeatherData, fetchCities } from "./api/fetch.js";
import { escapeHTML, debounce } from "./helpers.js";

export function initLifeSearch() {
  if (!UI_ELEMS.searchInput || !UI_ELEMS.searchResults) return;

  const debounceSearch = debounce(handleSearch);
  UI_ELEMS.searchInput.addEventListener("input", debounceSearch);

  initFetchWeatherOnClick(UI_ELEMS.searchResults);
  closeResultsOnOuterClick();
}

function initFetchWeatherOnClick(container) {
  if (!container) {
    console.warn("Container is not provided for initFetchWeatherOnClick fn");
    return;
  }
  container.addEventListener("click", (e) => {
    const li = e.target.closest(".search-results__item");
    if (!li) return;
    const city = li.dataset.city ?? "";
    fetchWeatherData(city);
  });
}

function closeResultsOnOuterClick() {
  if (!UI_ELEMS.searchResults) return;

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search__container")) {
      UI_ELEMS.searchInput.setAttribute("aria-expanded", "false");
      UI_ELEMS.searchResults.hidden = true;
    }
  });
}

async function handleSearch(e) {
  if (!UI_ELEMS.searchResults) return;

  const query = e.target.value.trim();

  try {
    if (query.length > 1) {
      const data = await fetchCities(query);
      renderCities(data, UI_ELEMS.searchResults);
    }
  } catch (err) {
    console.log(err);
  }
}

function renderCities(data = null, container = null) {
  if (data == null || container == null) return;

  const fragment = document.createDocumentFragment();
  data.forEach((item) => {
    const li = createHtml(item);
    if (!li) return;
    fragment.append(li);
  });
  container.append(fragment);
  UI_ELEMS.searchInput.setAttribute("aria-expanded", "true");
  container.hidden = false;
}

function createHtml(item = "") {
  if (!item) return;
  try {
    const { flagImgSrc, name, state } = generateProps(item);

    const li = document.createElement("li");
    li.classList.add("search-results__item");
    li.dataset.city = name;
    li.setAttribute("role", "option");
    li.innerHTML = `
    <div class="flex gap-10 flex-cross-axis-center">
      ${
        flagImgSrc
          ? `<img width="40" height="27" src="${escapeHTML(
              flagImgSrc
            )}" alt="${escapeHTML(name)} flag">`
          : ""
      }
      <div>
          <div>
              <strong>${escapeHTML(name)}</strong>
              <span>${escapeHTML(state)}</span>
          </div>
      </div>
    </div>
    `;
    return li;
  } catch (err) {
    console.log(err);
  }
}

function generateProps(item = "") {
  if (!item) return;

  const flagImgSrc = getCountryFlag(item.country);
  const name = item.name ?? "";
  const state = item.state ? ", " + item.state : "";

  return { flagImgSrc, name, state };
}

function getCountryFlag(country = "") {
  const code = country.trim().toLowerCase();
  if (!country) return;
  return `https://flagcdn.com/w40/${code}.png`;
}
