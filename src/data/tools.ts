export type Tool = {
  slug: string;
  title: string;
  description: string;
  href: string;
  tags?: string[];
  external?: boolean;
};

export const tools: Tool[] = [
  {
    slug: "icebrick-failure-simulator",
    title: "IceBrick Failure Simulator",
    description:
      "Interactive what-if simulator: degrade an IceBrick thermal store (lost discharge power, lost usable capacity) and see how much added IT survives over 24 hours, with sensitivity grid.",
    href: "/artifacts/icebrick-failure-simulator.html",
    tags: ["simulator", "thermal", "capacity"],
  },
];
