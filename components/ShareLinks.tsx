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
      <h2 className="eyebrow mb-3">Share</h2>
      <ul className="flex flex-wrap gap-2">
        {links.map((l) => (
          <li key={l.name}>
            <a
              href={l.href}
              target={l.name === "Email" ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded-full border border-rule px-5 text-sm font-medium hover:border-forest-700 hover:text-forest-700"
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
