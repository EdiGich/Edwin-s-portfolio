export const BASE_URL = "https://edwingichira.dev";

export const profileImage = {
  url: `${BASE_URL}/assets/profile.jpg`,
  width: 900,
  height: 1200,
  alt: "Edwin Gichira",
};

// Next.js replaces a parent's openGraph object instead of merging it, so each
// page has to include the preview image itself.
export function socialMetadata({ title, description, path }) {
  return {
    openGraph: {
      title,
      description,
      url: `${BASE_URL}${path}`,
      siteName: "Edwin Gichira",
      type: "website",
      locale: "en_US",
      images: [profileImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [profileImage.url],
    },
  };
}
