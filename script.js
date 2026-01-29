const category = document.getElementById("category");
const valueInput = document.getElementById("value");
const fromSelect = document.getElementById("from");
const toSelect = document.getElementById("to");
const result = document.getElementById("result");

const units = {
  temperature: {
    celsius: "Celsius (°C)",
    fahrenheit: "Fahrenheit (°F)",
    kelvin: "Kelvin (K)"
  },
  mass: {
    kilogram: "Kilogram (kg)",
    gram: "Gram (g)",
    pound: "Pound (lb)",
    ounce: "Ounce (oz)"
  },
  area: {
    sqm: "Square Meter (m²)",
    sqkm: "Square Kilometer (km²)",
    sqft: "Square Foot (ft²)",
    sqin: "Square Inch (in²)",
    acre: "Acre",
    hectare: "Hectare"
  },
  length: {
    meter: "Meter (m)",
    kilometer: "Kilometer (km)",
    centimeter: "Centimeter (cm)",
    millimeter: "Millimeter (mm)",
    mile: "Mile (mi)",
    yard: "Yard (yd)",
    foot: "Foot (ft)",
    inch: "Inch (in)"
  },
  volume: {
    liter: "Liter (L)",
    milliliter: "Milliliter (mL)",
    cubicMeter: "Cubic Meter (m³)",
    cubicCentimeter: "Cubic Centimeter (cm³)",
    gallon: "Gallon (US gal)",
    quart: "Quart (US qt)",
    pint: "Pint (US pt)",
    cup: "Cup (US cup)",
    fluidOunce: "Fluid Ounce (US fl oz)",
    tablespoon: "Tablespoon (US tbsp)",
    teaspoon: "Teaspoon (US tsp)"
  }
};

function populateUnits() {
  fromSelect.innerHTML = "";
  toSelect.innerHTML = "";
  const currentUnits = units[category.value];
  for (const key in currentUnits) {
    fromSelect.innerHTML += `<option value="${key}">${currentUnits[key]}</option>`;
    toSelect.innerHTML += `<option value="${key}">${currentUnits[key]}</option>`;
  }
  toSelect.selectedIndex = 1;
}

function convert(value, from, to, category) {
  if (category === "temperature") {
    let celsius;
    if (from === "fahrenheit") celsius = (value - 32) * 5 / 9;
    else if (from === "kelvin") celsius = value - 273.15;
    else celsius = value;

    if (to === "fahrenheit") return (celsius * 9 / 5) + 32;
    if (to === "kelvin") return celsius + 273.15;
    return celsius;
  }

  if (category === "mass") {
    const toKg = {
      gram: value / 1000,
      pound: value * 0.453592,
      ounce: value * 0.0283495,
      kilogram: value
    };
    const kg = toKg[from];

    const fromKg = {
      gram: kg * 1000,
      pound: kg / 0.453592,
      ounce: kg / 0.0283495,
      kilogram: kg
    };
    return fromKg[to];
  }

  if (category === "area") {
    const toSqM = {
      sqm: value,
      sqkm: value * 1_000_000,
      sqft: value * 0.092903,
      sqin: value * 0.00064516,
      acre: value * 4046.86,
      hectare: value * 10000
    };
    const sqm = toSqM[from];

    const fromSqM = {
      sqm: sqm,
      sqkm: sqm / 1_000_000,
      sqft: sqm / 0.092903,
      sqin: sqm / 0.00064516,
      acre: sqm / 4046.86,
      hectare: sqm / 10000
    };
    return fromSqM[to];
  }

  if (category === "length") {
  // Convert all units to meters first
  const toMeter = {
    meter: value,
    kilometer: value * 1000,
    centimeter: value / 100,
    millimeter: value / 1000,
    mile: value * 1609.34,
    yard: value * 0.9144,
    foot: value * 0.3048,
    inch: value * 0.0254
  };
  const meters = toMeter[from];

  // Convert from meters to target unit
  const fromMeter = {
    meter: meters,
    kilometer: meters / 1000,
    centimeter: meters * 100,
    millimeter: meters * 1000,
    mile: meters / 1609.34,
    yard: meters / 0.9144,
    foot: meters / 0.3048,
    inch: meters / 0.0254
  };
  return fromMeter[to];
}

if (category === "volume") {
  // Convert all units to liters first
  const toLiter = {
    liter: value,
    milliliter: value / 1000,
    cubicMeter: value * 1000,
    cubicCentimeter: value / 1000,
    gallon: value * 3.78541,
    quart: value * 0.946353,
    pint: value * 0.473176,
    cup: value * 0.24,
    fluidOunce: value * 0.0295735,
    tablespoon: value * 0.0147868,
    teaspoon: value * 0.00492892
  };
  const liters = toLiter[from];

  // Convert from liters to target unit
  const fromLiter = {
    liter: liters,
    milliliter: liters * 1000,
    cubicMeter: liters / 1000,
    cubicCentimeter: liters * 1000,
    gallon: liters / 3.78541,
    quart: liters / 0.946353,
    pint: liters / 0.473176,
    cup: liters / 0.24,
    fluidOunce: liters / 0.0295735,
    tablespoon: liters / 0.0147868,
    teaspoon: liters / 0.00492892
  };
  return fromLiter[to];
}

}

function updateResult() {
  const value = parseFloat(valueInput.value);
  if (isNaN(value)) {
    result.textContent = "—";
    return;
  }
  const output = convert(value, fromSelect.value, toSelect.value, category.value);
  result.textContent = output.toLocaleString(undefined, { maximumFractionDigits: 6 });
}

category.addEventListener("change", () => {
  populateUnits();
  updateResult();
});
valueInput.addEventListener("input", updateResult);
fromSelect.addEventListener("change", updateResult);
toSelect.addEventListener("change", updateResult);

populateUnits();
