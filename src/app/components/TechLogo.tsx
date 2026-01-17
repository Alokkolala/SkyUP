import React from 'react';

interface TechLogoProps {
  seed: string;
  size?: number;
  className?: string;
}


export const TechLogo: React.FC<TechLogoProps> = ({
  seed,
  size = 40,
  className = ""
}) => {
  const getHash = (str: string) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return Math.abs(hash);
  };

  const hash = getHash(seed);
  const type = hash % 5;

  const renderMark = () => {
    switch (type) {
      case 0:
        return (
          <rect x="25" y="25" width="50" height="50" fill="currentColor" />
        );
      case 1:
        return (
          <path d="M50 20 L80 80 H20 Z" fill="currentColor" />
        );
      case 2:
        return (
          <g fill="currentColor">
            <rect x="20" y="20" width="25" height="60" />
            <rect x="55" y="20" width="25" height="60" />
          </g>
        );
      case 3:
        return (
          <path d="M25 25 H75 V45 H45 V75 H25 Z" fill="currentColor" />
        );
      case 4:
        return (
          <g fill="currentColor">
            <rect x="20" y="25" width="60" height="10" />
            <rect x="20" y="45" width="40" height="10" />
            <rect x="20" y="65" width="50" height="10" />
          </g>
        );
      default:
        return <rect x="30" y="30" width="40" height="40" fill="currentColor" />;
    }
  };

  return (
    <div
      className={`relative inline-flex items-center justify-center bg-white border border-slate-900 text-slate-900 shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 100 100" width="60%" height="60%">
        {renderMark()}
      </svg>
    </div>
  );
};
