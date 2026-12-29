import { socialMetadata } from "@/lib/seo";

export const metadata = {
  title: "Services",
  description:
    "Web development, UI design, Flutter app development, and AI integration services by Edwin Gichira — responsive, high-performance solutions built with Next.js, Django, and Tailwind CSS.",
  alternates: {
    canonical: "/services",
  },
  ...socialMetadata({
    title: "Services | Edwin Gichira",
    description:
      "Web development, UI design, Flutter app development, and AI integration services by Edwin Gichira.",
    path: "/services",
  }),
};

export default function ServicesLayout({ children }) {
  return children;
}
