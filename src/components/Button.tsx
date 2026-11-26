import { cn } from "@/lib/cn";
import Spinner from "@/components/icons/Spinner";
import HashLink from "@/components/HashLink";
import {
  ButtonHTMLAttributes,
  ElementType,
  MouseEventHandler,
  ReactNode,
} from "react";

type ButtonVariant = "primary" | "secondary" | "inverse";

interface ButtonBaseProps {
  children: ReactNode;
  isLoading?: boolean;
  loadingText?: string;
  className?: string;
  fullWidth?: boolean | "mobile";
  variant?: ButtonVariant;
  "aria-label"?: string;
}

export interface ButtonAsButtonProps extends ButtonBaseProps {
  href?: never;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  isExternal?: never;
}

interface ButtonAsLinkProps extends ButtonBaseProps {
  href: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  disabled?: never;
  type?: never;
  isExternal?: boolean;
}

type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

const BASE_STYLE =
  "group cursor-pointer py-2 px-4 rounded-md flex gap-2 items-center transition-colors";

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    "bg-lapis text-ghost-white hover:bg-[color-mix(in_oklab,var(--color-lapis),black_10%)] active:bg-[color-mix(in_oklab,var(--color-lapis),black_15%)] focus:outline-lapis",
  secondary:
    "bg-teal/10 text-teal hover:bg-teal/20 active:bg-teal/25 focus:outline-teal",
  inverse:
    "bg-white text-teal hover:bg-white/90 active:bg-white/80 focus:outline-white",
};

const STACKED_LABEL_STYLE =
  "col-start-1 row-start-1 inline-flex items-center gap-2";

const EXTERNAL_HREF =/^(?:[a-z][a-z\d+\-.]*:|\/\/)/i;

export default function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    isLoading = false,
    loadingText,
    fullWidth = false,
    className,
    "aria-label": ariaLabel,
  } = props;

  const hasLoadingState = isLoading || loadingText !== undefined;

  const content = hasLoadingState ? (
    <span className="grid items-center justify-items-center">
      <span className={cn(STACKED_LABEL_STYLE, isLoading && "invisible")}>
        {children}
      </span>
      <span className={cn(STACKED_LABEL_STYLE, !isLoading && "invisible")}>
        <Spinner
          aria-hidden="true"
          className="size-4 animate-spin text-white"
        />
        {loadingText ?? children}
      </span>
    </span>
  ) : (
    children
  );

  const widthStyle =
    fullWidth === "mobile" ? "w-full md:w-fit" : fullWidth ? "w-full" : "w-fit";

  const classes = cn(
    BASE_STYLE,
    VARIANT_STYLES[variant],
    widthStyle,
    className,
  );

  if (props.href !== undefined) {
    const isNativeAnchor =
      EXTERNAL_HREF.test(props.href) || props.href.startsWith("#");
    const Component: ElementType = isNativeAnchor ? "a" : HashLink;

    return (
      <Component
        className={classes}
        aria-label={ariaLabel}
        onClick={props.onClick}
        href={props.href}
        target={props.isExternal ? "_blank" : undefined}
        rel={props.isExternal ? "noopener noreferrer" : undefined}
      >
        {content}
      </Component>
    );
  }

  return (
    <button
      className={classes}
      aria-label={ariaLabel}
      onClick={props.onClick}
      type={props.type ?? "button"}
      disabled={props.disabled || isLoading}
      aria-busy={isLoading || undefined}
    >
      {content}
    </button>
  );
}
