import { img, videos } from "./media";

/**
 * Class & event offerings. These are SUGGESTED categories — edit freely once Ryana
 * confirms what she offers. No schedules or prices are published until confirmed.
 */
export const classOfferings = [
  {
    id: "beginner",
    title: "Beginner Hooping",
    blurb: "First hoop, first spin, first wow. Find your waist hoop rhythm and build confidence from zero.",
    for: "Kids & adults",
    image: img("ryana/teaching/student-first-hoop", "A young student holding a pink hoop in class"),
  },
  {
    id: "intermediate",
    title: "Intermediate & Advanced",
    blurb: "Multi-hoop, off-body tricks, transitions and flow combos, built into routines you can perform.",
    for: "Hoopers with the basics",
    image: img("ryana/hooping/student-flow-5", "Student spinning three hoops at once"),
  },
  {
    id: "private",
    title: "Private Sessions",
    blurb: "One-on-one time with Ryana, shaped entirely around your goals — a routine, a trick, a performance.",
    for: "Anyone",
    image: img("ryana/teaching/ryana-teaching-laugh", "Ryana laughing while teaching a young student"),
  },
  {
    id: "workshop",
    title: "Group Workshops",
    blurb: "High-energy sessions for schools, studios, communities and celebrations.",
    for: "Groups & organisations",
    image: img("ryana/teaching/group-class", "A group class posing with colourful hoops"),
  },
] as const;

export const experienceLevels = ["Never hooped before", "Beginner", "Intermediate", "Advanced"] as const;
export const classLocations = ["In person", "Online", "Either works"] as const;

export const eventTypes = [
  "Live performance",
  "Private event",
  "Corporate event",
  "Cultural event",
  "Workshop / collaboration",
  "Something else",
] as const;

export const performanceReel = [
  videos.rooftop,
  videos.festivalStage,
  videos.fireHoop,
  videos.flowArt,
  videos.goldenHour,
  videos.whiteRoom,
  videos.skates,
  videos.semiClassical,
  videos.theSwitch,
  videos.danceStudio,
  videos.studio,
];

export const studentGallery = [
  img("ryana/hooping/student-flow-1", "Student balancing multiple hoops"),
  img("ryana/hooping/student-flow-3", "Student in a standing split with a hoop at the ankle"),
  img("ryana/hooping/student-flow-6", "Student framed by hoops"),
  img("ryana/hooping/student-flow-9", "Student spinning hoops on arm and waist"),
  img("ryana/hooping/student-flow-11", "A young hooper spinning hoops on her arms and waist in the studio"),
  img("ryana/teaching/ryana-with-students", "Ryana with her young students"),
];

/** Record with Ryana — who an attempt enquiry can be for. */
export const recordAttempters = ["Myself", "My child", "A student or team", "A school or organisation"] as const;

/**
 * Record-day photographs from the supplied folder.
 * Ryana's students who set records (confirmed by the client, Dec 2026).
 * TODO(Ryana): confirm the families are happy for these photos to appear here.
 */
export const recordGallery = [
  img("ryana/record/record-day-1", "A young hooper with her India Book of Records certificate, medal and the 2026 edition"),
  img("ryana/record/record-day-2", "A young hooper smiling with her India Book of Records medal and certificate"),
  img("ryana/record/record-day-3", "A young hooper holding the India Book of Records 2026 edition and her certificate"),
  img("ryana/record/record-day-hug", "Ryana with a young hooper and a record certificate"),
];
