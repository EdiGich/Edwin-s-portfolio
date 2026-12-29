import { socialMetadata } from "@/lib/seo";

export const metadata = {
  title: "Work & Projects",
  description:
    "Explore Edwin Gichira's portfolio of web and mobile projects, including AI-powered apps, e-commerce sites, and full-stack builds built with Next.js, Flutter, and Django.",
  alternates: {
    canonical: "/work",
  },
  ...socialMetadata({
    title: "Work & Projects | Edwin Gichira",
    description:
      "Explore Edwin Gichira's portfolio of web and mobile projects, including AI-powered apps, e-commerce sites, and full-stack builds.",
    path: "/work",
  }),
};

export default function WorkLayout({ children }) {
  return children;
}
