import type { SVGProps } from "react";

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
};

export function ArrowRight(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowDown(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M12 4v15M6 13l6 6 6-6" />
    </svg>
  );
}

export function Play(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M7 4.8v14.4l12-7.2z" />
    </svg>
  );
}

export function Discord(p: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M19.27 5.33A16.5 16.5 0 0 0 15.2 4l-.25.46a12.4 12.4 0 0 1 3.6 1.54 12.9 12.9 0 0 0-11.1 0A12.4 12.4 0 0 1 11.05 4.5L10.8 4a16.5 16.5 0 0 0-4.07 1.33C3.62 9.9 2.79 14.34 3.2 18.72A16.6 16.6 0 0 0 8.24 21c.4-.55.76-1.14 1.07-1.76a10.8 10.8 0 0 1-1.69-.81c.14-.1.28-.21.41-.32a11.8 11.8 0 0 0 10.05 0c.13.11.27.22.41.32-.54.32-1.1.59-1.69.81.31.62.67 1.21 1.07 1.76a16.6 16.6 0 0 0 5.05-2.28c.48-5.08-.84-9.48-3.65-13.39ZM9.68 16.03c-.98 0-1.79-.9-1.79-2s.79-2.01 1.79-2.01 1.81.9 1.79 2.01c0 1.1-.79 2-1.79 2Zm4.63 0c-.98 0-1.79-.9-1.79-2s.79-2.01 1.79-2.01 1.8.9 1.79 2.01c0 1.1-.79 2-1.79 2Z" />
    </svg>
  );
}

export function YouTube(p: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M23.5 6.8a3 3 0 0 0-2.1-2.1C19.5 4.2 12 4.2 12 4.2s-7.5 0-9.4.5A3 3 0 0 0 .5 6.8C0 8.7 0 12 0 12s0 3.3.5 5.2a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.2.5-5.2s0-3.3-.5-5.2ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
    </svg>
  );
}

export function Copy(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <rect x="9" y="9" width="11" height="11" rx="1.5" />
      <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
    </svg>
  );
}

export function Check(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M4 12.5 9 17.5 20 6.5" />
    </svg>
  );
}

export function Crown(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M3 8l3.5 3L12 5l5.5 6L21 8l-1.8 10H4.8L3 8Z" />
      <path d="M4.8 18h14.4" />
    </svg>
  );
}

export function Flame(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M12 3s5 4.2 5 9a5 5 0 0 1-10 0c0-2 1-3.4 1-3.4S9.5 11 11 11c0-3.2 1-6.4 1-8Z" />
    </svg>
  );
}

export function Eye(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12Z" />
      <circle cx="12" cy="12" r="2.8" />
    </svg>
  );
}

export function Menu(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M3 7h18M3 12h18M3 17h18" />
    </svg>
  );
}

export function Close(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function External(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M14 4h6v6" />
      <path d="M20 4 11 13" />
      <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </svg>
  );
}

export const dimensionIcon = { overworld: Crown, nether: Flame, end: Eye } as const;
