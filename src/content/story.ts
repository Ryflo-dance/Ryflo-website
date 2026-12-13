import { img, videos } from "./media";

/**
 * Brand storytelling. Chapter copy is PROPOSED and should be reviewed by Ryana.
 * Facts we can show from supplied material are marked `verified`.
 */
export const chapters = [
  {
    id: "dancer",
    number: "01",
    title: "The Dancer",
    kicker: "Rhythm, discipline, expression",
    teaser: "Dancing since the age of three, and training in Bharatanatyam from eleven.",
    body: "Ryana has been dancing since she was three — it has been part of her life for as long as she can remember. At eleven she began formal training in Bharatanatyam, falling deeper in love with the classical form and sharpening her sense of rhythm, movement and expression. A childhood passion slowly grew into a lifelong path of dance, dedication and self-expression.",
    image: img("ryana/dance/dance-mudra", "Ryana in a red dress holding a dance mudra by the river"),
    caption: "Semi-classical dance",
  },
  {
    id: "hooper",
    number: "02",
    title: "The Hooper",
    kicker: "Circles, momentum, play",
    teaser: "A hoop picked up for fun at six became a self-taught passion — and then a profession.",
    body: "At six, Ryana picked up a hula hoop just for fun. Through her school years she taught herself trick after trick — hours of practice, plenty of experimenting and more than a few YouTube tutorials. The hobby became a passion, and once school was done she chose to hoop professionally and began formal training in the art.",
    video: videos.goldenHour,
    caption: "Golden hour flow",
  },
  {
    id: "creator",
    number: "03",
    title: "The Creator",
    kicker: "Colour, light, individuality",
    teaser: "A love of tapes and colour became Ryflo — so every hoop can be as unique as its hooper.",
    body: "Ryana has always loved playing with tapes, shades and colours, convinced that a hoop should reflect the person spinning it. That love became Ryflo: holographic tapes you can buy on their own or on a hula hoop customised just for you — so your hoop is as unique as your flow.",
    image: img("products/tapes/collection-stack-market", "Ryana holding a stack of colourful Ryflo tapes outdoors"),
    caption: "The first Ryflo collection",
  },
] as const;

/**
 * India Book of Records — details transcribed from the certificate photographs.
 * TODO(Ryana): add the exact certification date and any reference number.
 */
export const record = {
  holder: "Ryana Singh",
  publication: "India Book of Records 2026",
  title: "Maximum hula hoop knee spins on one leg performed in one minute by an individual",
  highlight: { value: "191", label: "anticlockwise knee spins in one minute" },
  date: null as string | null,
  description:
    "Ryana set the India Book of Records mark for the maximum hula hoop knee spins on one leg performed in one minute by an individual.",
  images: {
    hero: img("ryana/record/ryana-record-certificate", "Ryana holding her India Book of Records certificate and the 2026 edition"),
    kit: img("ryana/record/record-kit", "India Book of Records certificate, medal, badge and holder card"),
    medal: img("ryana/portraits/ryana-medal-kiss", "Ryana kissing her India Book of Records medal"),
    portrait: img("ryana/portraits/ryana-medal-portrait", "Ryana wearing her India Book of Records medal"),
  },
};

/** Milestones shown on /about. Only items supported by supplied material. */
export const milestones = [
  {
    label: "Classical roots",
    text: "Bharatanatyam training from the age of eleven — the root of her rhythm and expression.",
    image: img("ryana/dance/dance-arms-raised", "Ryana in a classical pose by the river"),
  },
  {
    label: "College",
    text: "President of her college dance society, leading a team across inter-college circuits.",
    image: img("ryana/archive/archive-dance-society-day", "A college dance group photo outdoors"),
  },
  {
    label: "On stage",
    text: "Brings hoop flow and dance to events, festivals and flow-art and dance meet-ups.",
    image: img("ryana/stage/fire-hoop-stage", "Ryana spinning a fire hoop on stage"),
  },
  {
    label: "Teaching",
    text: "Shares her craft with young hoopers and dancers, in the studio and in live online classes.",
    image: img("ryana/teaching/ryana-teaching-laugh", "Ryana laughing as she teaches a young student"),
  },
  {
    label: "Record",
    text: "Became an India Book of Records holder in the 2026 edition.",
    image: img("ryana/portraits/ryana-medal-kiss", "Ryana kissing her India Book of Records medal"),
  },
  {
    label: "Ryflo",
    text: "Founded Ryflo to bring performance-ready shine to every hooper's hoop.",
    image: img("products/tapes/collection-studio", "Every Ryflo tape colour together"),
  },
];

export const archive = [
  img("ryana/archive/archive-dance-team", "College dance team holding certificates"),
  img("ryana/archive/archive-dance-society-page", "Yearbook page about the dance society and its achievements"),
  img("ryana/archive/archive-hoop-carnival", "School carnival photograph of a child performing with a hoop"),
  img("ryana/archive/archive-dance-ensemble", "School dance ensemble in costume"),
  img("ryana/archive/archive-republic-day", "School Republic Day performance with the tricolour"),
  img("ryana/archive/archive-stage", "School stage competition"),
  img("ryana/archive/archive-college", "College group photograph"),
  img("ryana/stage/award-umang-24", "An award moment on stage at UMANG '24"),
  img("ryana/stage/award-annual-day", "Ryana receiving a prize at a college annual day"),
  img("ryana/archive/archive-dance-society-day", "A dance group photo outdoors"),
  img("ryana/stage/award-college-podium", "Ryana being honoured at a college podium"),
  img("ryana/archive/archive-dance-society-night", "A dance team together after an evening show"),
  img("ryana/stage/award-solo-dance", "Ryana receiving a certificate at a dance competition"),
];
