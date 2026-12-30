import { useMemo } from "react";
import { encodeQr } from "@/sections/PhotosSection/qr";

type QrCodeProps = { value: string; label: string; className?: string };

export const QrCode = ({ value, label, className = "" }: QrCodeProps) => {
  const { size, path } = useMemo(() => {
    const rows = encodeQr(value);
    const squares = rows.flatMap((row, y) => row.map((dark, x) => (dark ? `M${x} ${y}h1v1h-1z` : "")));
    return { size: rows.length, path: squares.join("") };
  }, [value]);

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label={label}
      className={className}
    >
      <path d={path} fill="currentColor" />
    </svg>
  );
};
