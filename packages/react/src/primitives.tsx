import { forwardRef, type ComponentPropsWithoutRef, type CSSProperties } from "react";

import { mergeClasses } from "./classes";

export type ButtonVariant = "default" | "outline" | "ghost" | "soft" | "gradient";

export interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  variant?: ButtonVariant;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, type = "button", variant = "default", ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      className={mergeClasses("ui-button", className)}
      data-variant={variant}
      type={type}
      {...props}
    />
  );
});

export interface CardProps extends ComponentPropsWithoutRef<"div"> {
  interactive?: boolean;
  variant?: "basic" | "bordered" | "elevated";
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { className, interactive = false, variant = "basic", ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={mergeClasses("ui-card", className)}
      data-interactive={interactive || undefined}
      data-variant={variant}
      {...props}
    />
  );
});

export const Badge = forwardRef<HTMLSpanElement, ComponentPropsWithoutRef<"span">>(function Badge(
  { className, ...props },
  ref,
) {
  return <span ref={ref} className={mergeClasses("ui-badge", className)} {...props} />;
});

export const Input = forwardRef<HTMLInputElement, ComponentPropsWithoutRef<"input">>(function Input(
  { className, ...props },
  ref,
) {
  return <input ref={ref} className={mergeClasses("ui-input", className)} {...props} />;
});

export interface StackProps extends ComponentPropsWithoutRef<"div"> {
  gap?: CSSProperties["gap"];
}

export const Stack = forwardRef<HTMLDivElement, StackProps>(function Stack(
  { className, gap, style, ...props },
  ref,
) {
  const customStyle = { ...style, "--ui-stack-gap": gap } as CSSProperties;
  return (
    <div ref={ref} className={mergeClasses("ui-stack", className)} style={customStyle} {...props} />
  );
});

export const Container = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function Container({ className, ...props }, ref) {
    return <div ref={ref} className={mergeClasses("ui-container", className)} {...props} />;
  },
);
