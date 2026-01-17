import React from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import logoImg from "figma:asset/4d0c73a509bd2fc28daa3fa35cc7aaaef5550f6d.png";

export const Logo = ({ className = "h-12 w-auto" }: { className?: string }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
        <ImageWithFallback 
            src={logoImg} 
            alt="SKY UP" 
            className="w-full h-full object-contain"
        />
    </div>
  );
};
