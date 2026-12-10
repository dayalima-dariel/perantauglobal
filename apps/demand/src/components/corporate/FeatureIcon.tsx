const iconPaths: Record<string, string> = {
  trust: "M12 3 20 6v5c0 5.2-3.4 8.4-8 10-4.6-1.6-8-4.8-8-10V6l8-3Z M8.5 12.2l2.2 2.2 4.9-5",
  people: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20v-1.3A5.2 5.2 0 0 1 7.7 13.5h2.6a5.2 5.2 0 0 1 5.2 5.2V20H2.5ZM16 4.3a3.5 3.5 0 0 1 0 6.8M17 14h.3a4.2 4.2 0 0 1 4.2 4.2V20h-4",
  spark: "m12 3 1.7 6.3L20 11l-6.3 1.7L12 19l-1.7-6.3L4 11l6.3-1.7L12 3ZM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z",
  search: "M10.8 18a7.2 7.2 0 1 0 0-14.4 7.2 7.2 0 0 0 0 14.4ZM16.2 16.2 21 21",
  briefcase: "M3 8.5h18v11H3zM8 8.5v-3h8v3M3 12h18M10 12v2h4v-2",
  check: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM7.8 12.2l2.7 2.7 5.8-6",
  route: "M7 5a2 2 0 1 0-4 0 2 2 0 0 0 4 0ZM21 19a2 2 0 1 0-4 0 2 2 0 0 0 4 0ZM7 5h7a3.5 3.5 0 0 1 0 7h-4a3.5 3.5 0 0 0 0 7h7",
  heart: "M20.8 8.8c0 4.2-8.8 10-8.8 10S3.2 13 3.2 8.8A4.2 4.2 0 0 1 11 6.5l1 1 1-1a4.2 4.2 0 0 1 7.8 2.3Z",
  chart: "M4 20V11h4v9H4ZM10 20V5h4v15h-4ZM16 20v-7h4v7h-4Z",
  clipboardCheck: "M9 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3M9 3h6v4H9zM8 14l2.5 2.5L16 11",
  milestones: "M8 5a2 2 0 1 0-4 0 2 2 0 0 0 4 0ZM20 19a2 2 0 1 0-4 0 2 2 0 0 0 4 0ZM8 5h6a3.5 3.5 0 0 1 0 7h-4a3.5 3.5 0 0 0 0 7h6",
  support: "M4 13v-2a8 8 0 0 1 16 0v2M7 11H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2v-6ZM17 11h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2v-6ZM19 17a4 4 0 0 1-4 4h-3",
  growth: "M4 4v16h16M8 15l4-4 3 2 5-6",
  document: "M6 3h8l4 4v14H6zM14 3v5h5M9 12h6M9 16h6",
  pin: "M19 10c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0ZM14.3 10a2.3 2.3 0 1 1-4.6 0 2.3 2.3 0 0 1 4.6 0Z",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 2",
  person: "M16 8a4 4 0 1 0-8 0 4 4 0 0 0 8 0ZM5 21v-2a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v2",
  healthcare: "M12 21S3 15.8 3 9.5a4.5 4.5 0 0 1 9-1.2 4.5 4.5 0 0 1 9 1.2C21 15.8 12 21 12 21ZM9 13h6m-3-3v6",
  hospitality: "M4 8h12v5a6 6 0 0 1-12 0V8ZM16 9h2.5a2.5 2.5 0 1 1 0 5H16M3 21h15M8 3v2m4-2v2",
  wellness: "M20 4c-8 0-14 4-14 11a5 5 0 0 0 5 5c7 0 9-8 9-16ZM4 22 15 11",
  industry: "M3 21V11l6-4v5l6-4v5l5-3v11H3ZM7 16h1m4 0h1m4 0h1M17 10V4h3v6",
  logistics: "M3 6h12v12H3zM15 10h4l3 4v4h-7M7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm11 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3.5 12h17M12 3c2.2 2.4 3.3 5.4 3.3 9s-1.1 6.6-3.3 9c-2.2-2.4-3.3-5.4-3.3-9S9.8 5.4 12 3Z",
};

export type FeatureIconName = keyof typeof iconPaths;

export function FeatureIcon({ name }: { name: FeatureIconName }) {
  return <span className="corp-feature-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={iconPaths[name]} /></svg></span>;
}
