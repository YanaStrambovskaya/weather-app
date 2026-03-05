import { updateErrorUI } from "../UI/updateErrorUI.js";
import { updateLoadingUI } from "../UI/updateLoadingUI.js";
import { updateStateProperties } from "../state/initState.js";
import { deepCopy } from "../helpers.js";
import { updateUI } from "../UI/updateUI.js";
import { cleanUISearch } from "../UI/cleanUISearch.js";

const API_KEY = "c064803503a13a83c0915fbf0addc7ec";

let citiesController = null;
let weatherController = null;
let lastRequestId = 0;

export async function fetchCities(query = "") {
  if (!query) return;
  if (citiesController) {
    citiesController.abort();
  }
  const localController = new AbortController();
  citiesController = localController;
  try {
    const response = await fetch(
      `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(
        query.trim()
      )}&limit=5&appid=${API_KEY}`,
      { signal: localController.signal }
    );
    if (!response.ok) {
      throw new Error(`${response.status} ${response.statusText}`);
    }
    const data = await response.json();
    return data;
  } catch (err) {
    if (err.name === "AbortError") {
      console.log("Cancelled");
      return;
    }
    throw err;
  } finally {
    if (citiesController === localController) {
      citiesController = null;
    }
  }
}

export async function fetchWeatherData(city = "") {
  if (!city) {
    console.warn("City is not provided");
    return;
  }

  if (weatherController) {
    weatherController.abort();
  }

  const localController = new AbortController();
  weatherController = localController;
  const requestId = ++lastRequestId;

  updateStateProperties({ error: false, loading: true });
  updateLoadingUI();
  updateErrorUI();

  try {
    const [current, forecast] = await Promise.all([
      fetchCurrentWeather(city, localController.signal),
      fetchHourlyNextDaysForecast(city, localController.signal),
    ]);

    if (!current || !forecast) {
      throw new Error(`City not found. Try another one`);
    }

    if (requestId !== lastRequestId) return;
    // if this is not the latest request, ignore result

    updateStateProperties({
      city: current.name,
      current,
      currentTempMax: forecast.currentTempMax,
      currentTempMin: forecast.currentTempMin,
      todayHourlyForecast: forecast.todayHourlyForecast,
      restDaysForecast: forecast.restDaysForecast,
    });
    updateUI();
  } catch (err) {
    if (err?.name === "AbortError") return;
    if (requestId !== lastRequestId) return;
    console.warn(err);
    updateStateProperties({ error: err.message });
    updateErrorUI();
  } finally {
    if (requestId === lastRequestId) {
      updateStateProperties({ loading: false });
      updateLoadingUI();
      cleanUISearch();
    }
  }
}

async function fetchCurrentWeather(city = "", signal) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
    city
  )}&units=metric&appid=${API_KEY}`;

  try {
    const response = await fetch(url, { signal });

    if (!response.ok) {
      throw new Error(`${response.status} ${response.statusText}`);
    }

    const data = await response.json();

    return {
      timestamp: Number(data.dt) * 1000,
      name: data.name,
      feels_like: data.main.feels_like,
      temp: Math.round(data.main.temp),
      humidity: data.main.humidity,
      weatherDesc: data.weather[0].description,
      weatherIcon: data.weather[0].icon,
      windSpeed: data.wind.speed,
    };
  } catch (err) {
    if (err?.name === "AbortError") throw err;
    throw err;
  }
}

async function fetchHourlyNextDaysForecast(city = "", signal) {
  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(
    city
  )}&units=metric&appid=${API_KEY}`;

  try {
    const response = await fetch(url, { signal });

    if (!response.ok) {
      throw new Error(`${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    const today = new Date().toLocaleDateString();

    const todayHourlyForecast = generateTodayHourlyForecast(today, data);
    const restDaysForecast = generaterestDaysForecast(today, data);

    const item = todayHourlyForecast[0];
    return {
      todayHourlyForecast,
      currentTempMax: item?.tempMax ?? null,
      currentTempMin: item?.tempMin ?? null,
      restDaysForecast,
    };
  } catch (err) {
    if (err?.name === "AbortError") throw err;
    throw err;
  }
}

function generaterestDaysForecast(today, data) {
  const restDaysArr = data.list.filter(
    (item) => new Date(item.dt * 1000).toLocaleDateString() !== today
  );

  const nextCombineMinMax = combineMinMaxByDate(restDaysArr);
  const nextCalculatedMinMax = calculateMaxMin(nextCombineMinMax);

  return restDaysArr
    .filter((el) => el.dt_txt.includes("12:00"))
    .slice(0, 4)
    .map((item) => {
      const reducedItem = {};
      const date = new Date(item.dt * 1000).toLocaleDateString();
      reducedItem["timestamp"] = Number(item.dt) * 1000;
      reducedItem["temp"] = Math.round(item.main.temp);
      reducedItem["tempMax"] = Math.ceil(nextCalculatedMinMax[date].tempMax);
      reducedItem["tempMin"] = Math.floor(nextCalculatedMinMax[date].tempMin);
      reducedItem["desc"] = item.weather[0].description;
      reducedItem["icon"] = item.weather[0].icon;
      reducedItem["precipitation"] = item.pop;

      return reducedItem;
    });
}

function generateTodayHourlyForecast(today, data) {
  const todayArr = data.list.filter(
    (item) => new Date(item.dt * 1000).toLocaleDateString() === today
  );

  const todayCombineMinMax = combineMinMaxByDate(todayArr);
  const todayCalculatedMinMax = calculateMaxMin(todayCombineMinMax);

  return todayArr.slice(0, 4).map((item) => ({
    timestamp: Number(item.dt) * 1000,
    temp: Math.round(item.main.temp),
    tempMax: Math.ceil(todayCalculatedMinMax[today].tempMax),
    tempMin: Math.floor(todayCalculatedMinMax[today].tempMin),
    desc: item.weather[0].description,
    icon: item.weather[0].icon,
    precipitation: item.pop,
  }));
}
function combineMinMaxByDate(arr) {
  return arr
    .map((el) => ({
      dateStr: new Date(el.dt * 1000).toLocaleDateString(),
      tempMax: el.main.temp_max,
      tempMin: el.main.temp_min,
    }))
    .reduce((acc, el) => {
      (acc[el.dateStr] ??= []).push(el);
      return acc;
    }, {});
}
function calculateMaxMin(data) {
  if (typeof data === "object" && !Array.isArray(data)) {
    const result = {};
    for (const [dateStr, arr] of Object.entries(data)) {
      result[dateStr] = arr.reduce(
        (acc, el) => ({
          date: el.dateStr,
          tempMax: Math.max(acc.tempMax, el.tempMax),
          tempMin: Math.min(acc.tempMin, el.tempMin),
        }),
        { tempMax: -Infinity, tempMin: Infinity }
      );
    }
    return result;
  }
}
