import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import styles from "./action.module.css";

type ActionTone = "outline" | "light" | "dark" | "sand";
type ActionDirection = "forward" | "up-right" | "up";

interface ActionAppearance {
  readonly tone?: ActionTone;
  readonly direction?: ActionDirection;
}

type ActionLinkProps = Omit<ComponentPropsWithoutRef<"a">, "children" | "href"> & ActionAppearance & {
  readonly href: string;
} & (
  | { readonly children: string; readonly iconOnly?: false }
  | { readonly children?: never; readonly iconOnly: true; readonly "aria-label": string }
);

type ActionButtonProps = Omit<ComponentPropsWithoutRef<"button">, "children"> & ActionAppearance & {
  readonly children: string;
};

function ActionContent({ label, direction }: { readonly label?: string; readonly direction: ActionDirection }) {
  return (
    <>
      {label !== undefined && (
        <span className={styles.label}>
          <span>{label}</span>
          <span aria-hidden="true">{label}</span>
        </span>
      )}
      <span className={styles.icon} data-direction={direction} aria-hidden="true">
        <svg viewBox="0 0 20 20" fill="none" focusable="false">
          <path d="M4.25 10h11.5m-4.5-4.5 4.5 4.5-4.5 4.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </>
  );
}

export function ActionLink({ href, children, direction = "forward", tone = "outline", iconOnly, className, ...props }: ActionLinkProps) {
  const linkProps = {
    ...props,
    href,
    className: `${styles.action}${className ? ` ${className}` : ""}`,
    "data-action-tone": tone,
    "data-icon-only": iconOnly || undefined,
  };
  const content = <ActionContent label={children} direction={direction} />;
  const isPage = href.startsWith("/") && !href.startsWith("//") && !href.startsWith("/media/");

  return isPage ? <Link {...linkProps}>{content}</Link> : <a {...linkProps}>{content}</a>;
}

export function ActionButton({ children, direction = "forward", tone = "dark", className, type = "button", ...props }: ActionButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={`${styles.action}${className ? ` ${className}` : ""}`}
      data-action-tone={tone}
    >
      <ActionContent label={children} direction={direction} />
    </button>
  );
}
