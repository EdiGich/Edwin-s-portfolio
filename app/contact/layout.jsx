import { socialMetadata } from "@/lib/seo";

export const metadata = {
  title: "Contact",
  description:
    "Get in touch with Edwin Gichira for web development, Flutter app development, or UI design projects. Available for freelance work in Mombasa, Kenya and remotely.",
  alternates: {
    canonical: "/contact",
  },
  ...socialMetadata({
    title: "Contact | Edwin Gichira",
    description:
      "Get in touch with Edwin Gichira for web development, Flutter app development, or UI design projects.",
    path: "/contact",
  }),
};

export default function ContactLayout({ children }) {
  return children;
}
