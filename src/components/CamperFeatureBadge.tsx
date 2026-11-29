import {
  FiCheck,
  FiCoffee,
  FiDroplet,
  FiMonitor,
  FiRadio,
  FiRefreshCw,
  FiSettings,
  FiThermometer,
  FiTruck,
  FiWind,
  FiZap,
} from "react-icons/fi";
import { FaGasPump } from "react-icons/fa6";
import { GiFuelTank } from "react-icons/gi";
import type { IconType } from "react-icons";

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

const featureIcons: Record<string, IconType> = {
  ac: FiWind,
  alcove: FiTruck,
  automatic: FiSettings,
  bathroom: FiDroplet,
  diesel: GiFuelTank,
  electric: FiZap,
  gas: FiDroplet,
  hybrid: FiRefreshCw,
  integrated: FiTruck,
  kitchen: FiCoffee,
  manual: FiSettings,
  microwave: FiZap,
  panel_van: FiTruck,
  petrol: FaGasPump,
  radio: FiRadio,
  refrigerator: FiThermometer,
  semi_integrated: FiTruck,
  tv: FiMonitor,
  water: FiDroplet,
};

export default function CamperFeatureBadge({
  feature,
  variant,
}: {
  feature: string;
  variant: "card" | "detail";
}) {
  const Icon = featureIcons[feature] ?? FiCheck;
  const label =
    featureLabels[feature] ?? feature.replaceAll("_", " ");

  return (
    <span className={variant === "card" ? "amenity-pill" : "detail-feature"}>
      <Icon aria-hidden="true" className="feature-icon" />
      {label}
    </span>
  );
}
