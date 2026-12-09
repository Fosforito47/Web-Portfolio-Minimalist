import { useState } from "react";
import { X } from "lucide-react";
import { twMerge } from "tailwind-merge";

export function Chip({
  label,
  variant = "outlined",
  color = "primary",
  size = "medium",
  hover = true,
  icon,
  avatar,
  onClick,
  active = false,
  className = "",
}) {
  // Estado interno del Chip
  /**
   * Esta constante es un react hook useState
   * isActive es una variable booleana de estado que almacena si el boton est activo
   * setIsActive vuelve a renderizar el componente
   * useState(active): define el valor inicial con el valor por defecto del prop, en este caso 'false'
   */
  //   const [isActive, setIsActive] = useState(active);

  /* === Paleta de Colores === */
  /**
   * colorStyle define el color del borde y texto
   */
  const colorStyles = {
    primary: `text-primary ${active ? "border-accent" : "border-border"}`,
  };

  const backgroundStyles = {
    primary: "bg-accent/50",
  };

  const sizeStyles = {
    medium: "text-[12px] px-3 py-[6px]",
    large: "text-[14px] px-4 py-[8px]",
    xl_2: "text-[16px] px-5 py-[10px]",
  };

  const variantStyles = {
    filled: backgroundStyles[color],
    outlined: "bg-transparent",
  };

  /* === Manejador de Click  === */
  //   const handleClick = () => {
  //     setIsActive(!isActive);
  //     onClick?.();
  //   };

  return (
    <button
      type="button"
      onClick={onClick}
      className={twMerge(`
        inline-flex items-center rounded-full
        font-medium select-none border-[1.5px]
        transition-all duration-300
        ${onClick ? "cursor-pointer" : "cursor-default"}    
        ${colorStyles[color] ?? colorStyles.primary}
        ${variantStyles[variant] ?? variantStyles.outlined}
        ${sizeStyles[size] ?? sizeStyles.medium}
       ${hover ? `hover:border-primary dark:hover:border-white  hover:transition-none` : ``}
        ${className}
      `)}
    >
      {/* Avatar */}
      {avatar && (
        <span className="mr-2 h-5 w-5 overflow-hidden rounded-full">
          {avatar}
        </span>
      )}

      {/* Icon */}
      {icon && <span className="mr-1 text-sm">{icon}</span>}

      {/* Label */}
      <span
        className={`
          transition-colors duration-300
          ${active ? "text-accent" : "text-text-primary"}
        `}
      >
        {label}
      </span>
    </button>
  );
}
