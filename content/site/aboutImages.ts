import type { AviationImage } from "./aviationImages";

/**
 * Technology photography for the /about page.
 *
 * From Wikimedia Commons, licensed for commercial use (CC0 or CC BY-SA). These
 * are general photographs of code and of people working — not Skyora's
 * campus, staff or students — and their alt text says only what is in frame.
 * Credits are rendered on /credits from this list; keep `author`, `license`
 * and `source` with each image if one is swapped.
 */
export const aboutImages = {
  "plane-belly": {
    src: "/home/plane-belly.jpg",
    alt: "A passenger jet seen from directly below against a clear evening sky",
    width: 2000,
    height: 3568,
    title: "Jet overhead at dusk",
    author: "Supplied by Skyora",
    license: "Supplied",
    source: "",
  },
  "code-pixels": {
    src: "/home/code-pixels-v2.jpg",
    alt: "The word code spelled in glowing green pixel blocks on a dark background",
    width: 1500,
    height: 2625,
    title: "Glowing pixel code",
    author: "Supplied by Skyora",
    license: "Supplied",
    source: "",
  },
  "coding-face": {
    src: "/about/coding-face.jpg",
    alt: "Close-up of a face in profile with lines of code projected across the skin",
    width: 1440,
    height: 2145,
    title: "Face with projected code",
    author: "Supplied by Skyora",
    license: "Supplied",
    source: "",
  },
  "code-monitor": {
    src: "/about/code-monitor.jpg",
    alt: "Lines of source code glowing on a dark computer monitor",
    width: 2400,
    height: 1600,
    title: "Code on computer monitor (Unsplash).jpg",
    author: "Markus Spiske",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg",
  },
  "laptop-coding": {
    src: "/about/laptop-coding.jpg",
    alt: "A developer writing code on a laptop, seen over the shoulder",
    width: 2400,
    height: 1600,
    title: "Laptop coding programs (Unsplash).jpg",
    author: "Tirza van Dijk",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Laptop_coding_programs_(Unsplash).jpg",
  },
  "macro-code": {
    src: "/about/macro-code.jpg",
    alt: "Close-up of code in an editor on a laptop screen",
    width: 2400,
    height: 1600,
    title: "Macro laptop coding (Unsplash).jpg",
    author: "Marc Mueller",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Macro_laptop_coding_(Unsplash).jpg",
  },
  workstation: {
    src: "/about/workstation.jpg",
    alt: "A desk with monitors and a keyboard in warm evening light",
    width: 2400,
    height: 1600,
    title: "Battle- & Workstation (Unsplash).jpg",
    author: "Caspar Rubin",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Battle-_%26_Workstation_(Unsplash).jpg",
  },
  mentoring: {
    src: "/about/mentoring-hd.jpg",
    alt: "Two colleagues working through a problem together at a laptop",
    width: 2400,
    height: 1611,
    title: "Rawpixel.com 2017-06-02 (Unsplash).jpg",
    author: "rawpixel.com",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Rawpixel.com_2017-06-02_(Unsplash).jpg",
  },
  // Supplied by Skyora, not from Wikimedia Commons: no `source`, so /credits
  // leaves it out. Usage rights are the client's to confirm (content/TODO.md).
  "world-map": {
    src: "/about/world-map-crop.jpg",
    alt: "A backlit world map mounted on a dark wall, with small coloured lights marking cities",
    width: 1560,
    height: 1207,
    title: "Backlit world map",
    author: "Supplied by Skyora",
    license: "Supplied",
    source: "",
  },
} satisfies Record<string, AviationImage>;

export type AboutImageKey = keyof typeof aboutImages;
