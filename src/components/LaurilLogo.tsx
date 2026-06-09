import React from "react";
import logo from "../assets/logo-lauril.png";

type LaurilLogoProps = {
  className?: string;
};

export default function LaurilLogo({ className = "w-11 h-11" }: LaurilLogoProps) {
  return (
    <img
      src={logo}
      alt="Logo Lauril"
      className={`${className} object-cover object-top aspect-square transition-transform duration-500 hover:rotate-6 hover:scale-105`}
    />
  );
}
