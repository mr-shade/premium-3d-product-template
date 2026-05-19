import {
  blackImg,
  blueImg,
  highlightFirstVideo,
  highlightFourthVideo,
  highlightSecondVideo,
  highlightThirdVideo,
  whiteImg,
  yellowImg,
} from "../assets";

export const navLists = ["Features", "3D Model", "Cinematics", "Pricing", "FAQ"];

export const hightlightsSlides = [
  {
    id: 1,
    textLists: [
      "React 19 & Three.js.",
      "High-fidelity rendering.",
      "Unparalleled web experiences.",
    ],
    video: highlightFirstVideo,
    videoDuration: 4,
  },
  {
    id: 2,
    textLists: ["GSAP Timelines.", "So smooth. So responsive. So premium."],
    video: highlightSecondVideo,
    videoDuration: 5,
  },
  {
    id: 3,
    textLists: [
      "Cinematic Product Showcase",
      "High retention layouts that",
      "keep users hooked on details.",
    ],
    video: highlightThirdVideo,
    videoDuration: 2,
  },
  {
    id: 4,
    textLists: ["Fully Customizable.", "Rebrand colors & texts in seconds."],
    video: highlightFourthVideo,
    videoDuration: 3.63,
  },
];

export const models = [
  {
    id: 1,
    title: "Interactive Customizer: Natural Titanium",
    color: ["#8F8A81", "#ffe7b9", "#6f6c64"],
    img: yellowImg,
  },
  {
    id: 2,
    title: "Interactive Customizer: Blue Titanium",
    color: ["#53596E", "#6395ff", "#21242e"],
    img: blueImg,
  },
  {
    id: 3,
    title: "Interactive Customizer: White Titanium",
    color: ["#C9C8C2", "#ffffff", "#C9C8C2"],
    img: whiteImg,
  },
  {
    id: 4,
    title: "Interactive Customizer: Black Titanium",
    color: ["#454749", "#3b3b3b", "#181819"],
    img: blackImg,
  },
];

export const sizes = [
  { label: "Small", value: "small" },
  { label: "Large", value: "large" },
];

export const footerLinks = [
  "Privacy Policy",
  "Terms of Use",
  "Sales Policy",
  "Legal",
  "Site Map",
];

export const sourceCode = "https://github.com/sanidhyy/apple-clone";
