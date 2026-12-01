export function ShareLinks({ url, title }: { url: string; title: string }) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { name: "X", href: `https://x.com/intent/post?url=${u}&text=${t}` },
    { name: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}` },
    { name: "Email", href: `mailto:?subject=${t}&body=${u}` },
  ];
  return (
    <div>
      <h2 className="label mb-3 text-ink-soft">Share</h2>
      <ul className="flex flex-wrap gap-x-5 gap-y-1 lg:flex-col">
        {links.map((l) => (
          <li key={l.name}>
            <a
              href={l.href}
              target={l.name === "Email" ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="link inline-flex min-h-11 items-center text-[0.9375rem] lg:min-h-9"
            >
              {l.name}
              <span className="sr-only">: share this page{l.name === "Email" ? "" : " (opens in a new tab)"}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
