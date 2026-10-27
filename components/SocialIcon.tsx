import { siGithub, siMedium } from "simple-icons";

const paths: Record<string, string> = {
  GitHub: siGithub.path,
  Medium: siMedium.path,
  // simple-icons no longer ships LinkedIn; a plain "in" monogram stands in.
  LinkedIn:
    "M3 3h18v18H3zM7 10v7h2.4v-7zm1.2-3.8a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8M11.2 10v7h2.4v-3.7c0-1 .3-1.8 1.4-1.8s1.3.9 1.3 1.9V17h2.4v-4.2c0-2.2-1.1-3-2.6-3-1.2 0-2 .6-2.3 1.2V10z",
};

export function SocialIcon({ platform, className = "h-5 w-5" }: { platform: string; className?: string }) {
  const d = paths[platform];
  if (!d) return null;
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false" fill="currentColor" fillRule="evenodd">
      <path d={d} />
    </svg>
  );
}
