import { useMemo } from "react";
import { serverName } from "../../../http/server";
import { getBrandTints } from "../../../utils/getBrandTints";

const CategoryIcon = ({
  icon,
  color,
  size = "60rem",
  borderWidth = "2rem",
  borderRadius = "10rem",
  iconSize = "32rem",
}) => {
  const outerStyle = useMemo(
    () => ({
      ...getBrandTints(color),
      width: size,
      height: size,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "var(--brand-lightest)",
      border: `${borderWidth} solid var(--brand-light)`,
      borderRadius,
    }),
    [color, size, borderWidth, borderRadius],
  );

  const innerStyle = useMemo(() => {
    const mask = icon
      ? `url("${serverName}${encodeURI(icon)}") center / contain no-repeat`
      : "none";
    return {
      width: iconSize,
      height: iconSize,
      backgroundColor: "var(--brand-color)",
      WebkitMask: mask,
      mask,
    };
  }, [icon, iconSize]);

  return (
    <div style={outerStyle}>
      <div style={innerStyle} />
    </div>
  );
};

export default CategoryIcon;
