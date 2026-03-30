import Image from "next/image";
import React from "react";

interface ImageShowcaseProps {
  curveSide?: "left" | "right";
  className?: string;
  children: React.ReactNode;
}

const ImageShowcase: React.FC<ImageShowcaseProps> = ({
  curveSide = "left",
  className = "",
  children,
}) => {
  const curveClass =
    curveSide === "left" ? "rounded-tl-[120px]" : "rounded-tr-[120px]";

  return (
    <div className={`relative overflow-hidden rounded-2xl ${curveClass} ${className}`}>
      {children}
    </div>
  );
};

export default ImageShowcase;
