import type { ReactNode } from "react";

interface BtnProps {
  id: string;
  label: string;
  className?: string;
  children?: ReactNode;
  onClick?: () => void;
}

type ButtonProps = BtnProps & {
  type?: "reset" | "submit" | "button";
  iconPosition?: "left" | "right";
  iconShow?: boolean;
};

export const Button = ({ type = "submit", iconShow = false, iconPosition = "left", className, label = "Button", onClick, children }: ButtonProps) => {
  return (
    <button type={type} className={className} onClick={onClick}>
      {iconShow && iconPosition === "left" && children}
      <span>{label}</span>
      {iconShow && iconPosition === "right" && children}
    </button>
  )
}