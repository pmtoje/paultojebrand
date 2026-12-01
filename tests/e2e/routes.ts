export const staticRoutes = ["/", "/about", "/work", "/perspectives", "/impact", "/beyond-the-work", "/speaking", "/contact", "/privacy"];

/** Approved detail routes: present in both preview and production builds. */
export const detailRoutes = [
  "/work/gosa-cooperative-operating-system",
  "/work/agency-banking-network-development",
  "/work/bordo-village-rural-transformation",
  "/work/araf-retail-asset-factory",
  "/work/stitchworks-collective",
  "/work/mission-to-mangu",
  "/work/credit360",
  "/perspectives/innovation-the-key-to-nigerias-development",
  "/perspectives/the-politics-of-the-corporate-world",
  "/perspectives/category/technology-and-society",
  "/perspectives/category/leadership",
];

export const allRoutes = [...staticRoutes, ...detailRoutes];

/** Preview-only routes (pending content). */
export const previewRoutes = ["/perspectives/writing-the-rulebook-first", "/perspectives/category/product-strategy"];
