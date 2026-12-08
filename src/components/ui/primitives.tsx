import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import { getContent } from "@/content";
import { localHref } from "@/lib/locales";
import type { TrackAttrs } from "@/lib/analytics";

export function Badge({
  icon = "shield",
  children,
  variant,
  className = "",
}: {
  icon?: IconName;
  children: ReactNode;
  variant?: "plain";
  className?: string;
}) {
  return (
    <span className={`badge ${variant ? `badge-${variant}` : ""} ${className}`}>
      <Icon name={icon} size={14} />
      {children}
    </span>
  );
}

type BtnVariant = "glow" | "ghost" | "ghost-accent" | "light";

export function Button({
  href = "#",
  variant = "glow",
  size,
  block,
  icon,
  iconEnd,
  tone,
  children,
  className = "",
  track,
}: {
  href?: string;
  variant?: BtnVariant;
  size?: "sm" | "lg";
  block?: boolean;
  icon?: IconName;
  /** Icon after the label (e.g. ↗); it nudges in its own direction on hover. */
  iconEnd?: IconName;
  tone?: string;
  children: ReactNode;
  className?: string;
  /** Analytics event for clicks (trackAttrs in src/lib/analytics.ts). */
  track?: TrackAttrs;
}) {
  const cls = ["btn", `btn-${variant}`, size && `btn-${size}`, block && "btn-block", tone && `tone-${tone}`, className]
    .filter(Boolean)
    .join(" ");
  const external = /^https?:\/\//.test(href);
  return (
    <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...track}>
      {icon && <Icon name={icon} size={16} />}
      {children}
      {iconEnd && <Icon name={iconEnd} size={16} className={`btn-icon-end btn-icon-${iconEnd}`} />}
    </a>
  );
}

export function SectionHeader({
  id,
  badge,
  badgeIcon,
  title,
  text,
  align = "center",
  as: Tag = "h2",
  reveal = true,
}: {
  /** Id of the heading, for aria-labelledby on the section. */
  id?: string;
  badge?: string;
  badgeIcon?: IconName;
  title: ReactNode;
  text?: ReactNode;
  align?: "center" | "left";
  as?: "h1" | "h2";
  /** Fade up on scroll. Off for content animated by its own timeline. */
  reveal?: boolean;
}) {
  return (
    <header className={`sh ${align === "left" ? "left" : ""}`} data-reveal={reveal ? "" : undefined}>
      {badge && <Badge icon={badgeIcon}>{badge}</Badge>}
      <Tag id={id} className="h2 grad-text">
        {title}
      </Tag>
      {text && <p className="sh-text">{text}</p>}
    </header>
  );
}

export function GlowFrame({
  children,
  className = "",
  innerClassName = "",
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}) {
  return (
    <div className={`frame ${className}`}>
      <div className={`frame-inner ${innerClassName}`}>{children}</div>
    </div>
  );
}

/**
 * The J mark (the favicon's J, from the v1 site: same shapes as
 * src/app/icon.svg) + two-tone spaced wordmark. Only the bar above the J
 * follows the accent palette; the disc and the J keep their colours.
 * On phones the header hides the wordmark (.logo-word, mobile.css).
 * `decorative` renders it as plain, unfocusable markup (inside mock UIs).
 */
export async function Logo({ compact = false, decorative = false }: { compact?: boolean; decorative?: boolean }) {
  const { site, ui, locale } = await getContent();
  const content = (
    <>
      <svg className="logo-mark" viewBox="0 0 412 412" aria-hidden="true">
        <circle className="logo-disc" cx="206" cy="206" r="200" />
        <rect className="logo-bar" x="183" y="64" width="110" height="44" />
        <path
          className="logo-j"
          d="M119 142H292.5V260A86.75 86.75 0 0 1 119 260V228H162.5V260A43.25 43.25 0 0 0 249 260V185.5H119Z"
        />
      </svg>
      {!compact && (
        <span className="logo-word">
          {site.wordmark.first}
          <span className="logo-second">{site.wordmark.second}</span>
        </span>
      )}
    </>
  );
  if (decorative) return <span className="logo">{content}</span>;
  return (
    <Link href={localHref("/", locale)} className="logo" aria-label={ui.home}>
      {content}
    </Link>
  );
}
