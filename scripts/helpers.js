export function escapeHTML(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function debounce(callback, delay = 500) {
  let timeoutId;

  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      callback.apply(this, args);
    }, delay);
  };
}

export function capitalizeFirstLetter(str = "") {
  if (!str) return "";
  const arr = str.split(" ");
  return arr
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function getIcon(iconCode = "", size = 4) {
  if (!iconCode) return "";
  return `https://openweathermap.org/img/wn/${iconCode}@${size}x.png`;
}

export function deepCopy(value) {
  const newObj = copy(value);
  return newObj;
}

function copy(value) {
  // handle primitives and null
  if (typeof value !== "object" || value === null) {
    return value;
  }
  if (Array.isArray(value)) {
    // handle Arrays
    return value.map(copy);
  }

  if (typeof value === "object" && !Array.isArray(value)) {
    // handle Objects
    return Object.entries(value).reduce((acc, [key, value]) => {
      acc[key] = copy(value);
      return acc;
    }, {});
  }
}
