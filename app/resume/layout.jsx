import { socialMetadata } from "@/lib/seo";

export const metadata = {
  title: "Resume & Experience",
  description:
    "Edwin Gichira's professional background — 3+ years of experience as a freelance software engineer building web and mobile solutions with React, Next.js, Flutter, and Django.",
  alternates: {
    canonical: "/resume",
  },
  ...socialMetadata({
    title: "Resume & Experience | Edwin Gichira",
    description:
      "Edwin Gichira's professional background — 3+ years building web and mobile solutions with React, Next.js, Flutter, and Django.",
    path: "/resume",
  }),
};

export default function ResumeLayout({ children }) {
  return children;
}
