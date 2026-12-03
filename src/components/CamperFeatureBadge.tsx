import type { IconType } from "react-icons";
import { getFeatureLabel } from "@/lib/format";

export default function CamperFeatureBadge({
  feature,
  icon: Icon,
}: {
  feature: string;
  icon?: IconType;
}) {
  return (
    <span className="feature-badge">
      {Icon && <Icon aria-hidden="true" className="feature-icon" />}
      {getFeatureLabel(feature)}
    </span>
  );
}
