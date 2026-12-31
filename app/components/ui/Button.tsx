import type { ComponentPropsWithoutRef, ReactNode } from "react";
import styles from "./Button.module.css";

type ButtonProps =
  | ({
      href: string;
      text?: string;
      children?: ReactNode;
    } & Omit<ComponentPropsWithoutRef<"a">, "href" | "children">)
  | ({
      href?: never;
      text?: string;
    } & ComponentPropsWithoutRef<"button">);

export default function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { href, text, children, className, ...anchorProps } = props;

    return (
      <a
        className={`${styles.button} ${className ?? ""}`.trim()}
        href={href}
        {...anchorProps}
      >
        {children ?? text}
      </a>
    );
  }

  const { text, className, children, ...buttonProps } = props;

  return (
    <button
      className={`${styles.button} ${className ?? ""}`.trim()}
      {...buttonProps}
    >
      {children ?? text}
    </button>
  );
}