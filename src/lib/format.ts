const featureLabels: Record<string, string> = {
  ac: "AC",
  alcove: "Alcove",
  automatic: "Automatic",
  bathroom: "Bathroom",
  diesel: "Diesel",
  electric: "Electric",
  gas: "Gas",
  hybrid: "Hybrid",
  integrated: "Integrated",
  kitchen: "Kitchen",
  manual: "Manual",
  microwave: "Microwave",
  panel_van: "Panel Van",
  petrol: "Petrol",
  radio: "Radio",
  refrigerator: "Refrigerator",
  semi_integrated: "Semi Integrated",
  tv: "TV",
  water: "Water",
};

export function getFeatureLabel(feature: string) {
  if (featureLabels[feature]) return featureLabels[feature];
  const words = feature.replaceAll("_", " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/** 8000 -> "€8000" */
export function formatPrice(price: number) {
  return `€${price}`;
}

/** "Ukraine, Kyiv" -> "Kyiv, Ukraine" */
export function formatLocation(location: string) {
  return location
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean)
    .reverse()
    .join(", ");
}

/** "6.8m" -> "6.8 m", "22l/100km" -> "22 l / 100km" */
export function formatMeasure(value: string) {
  return value
    .replace(/^(\d+(?:[.,]\d+)?)\s*([a-zA-Z]+)/, "$1 $2")
    .replace(/\s*\/\s*/, " / ");
}
