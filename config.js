/**
 * GraphixEye India — Link Hub Configuration
 * -----------------------------------------
 * Edit this file to customize your profile, social icons, and link cards.
 * No build step required — works directly on GitHub Pages and local file:// preview.
 */

window.LINKTREE_CONFIG = {
  brand: {
    name: "GraphixEye India",
    tagline: "New Media & Immersive Design Solutions",
    bio: "VR Tours, Industrial Digital Twins, AR Visualizers & Interactive Installations.",
    slogan: "We Do As We Promise",
    defaultTheme: "dark", // "dark" (Signature Navy #001C43) | "light" (Pure White #FFFFFF)
    logoDark: "./assets/logos/logo-white-red.svg",
    logoLight: "./assets/logos/logo-primary-color.svg",
    websiteLabel: "www.GraphixEyeSA.com",
    websiteUrl: "https://www.GraphixEyeSA.com",
    copyrightText: "All rights reserved."
  },

  // Optional compact social icons (kept empty for a minimal layout)
  socials: [],

  // Link buttons separated into Demos and Socials
  groups: [
    {
      id: "demos",
      title: "Demos",
      links: [
        {
          title: "Furniture AR",
          url: "https://anandsvijay.github.io/TestWebAR/",
          icon: "home"
        },
        {
          title: "Garden AR",
          url: "https://anandsvijay.github.io/TestWebAR/",
          icon: "leaf"
        }
      ]
    },
    {
      id: "socials",
      title: "Socials",
      links: [
        {
          title: "LinkedIn",
          url: "https://www.linkedin.com/in/graphixeye-india-9b75b8445/",
          icon: "linkedin"
        }
      ]
    }
  ]
};
