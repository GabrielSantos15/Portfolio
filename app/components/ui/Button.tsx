import { ComponentPropsWithoutRef } from "react";
import styles from "./Button.module.css";

interface ButtonProps extends ComponentPropsWithoutRef<"a"> {
  text: string;
}

export default function Button({ text, className, ...props }: ButtonProps) {
  return (
    <a 
      className={`${styles.button} ${className || ""}`} 
      {...props}
    >
      {text}
    </a>
  );
}