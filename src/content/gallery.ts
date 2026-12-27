import { img, videos, type Img, type Video } from "./media";
import { archive } from "./story";

export type GalleryCategory = "performances" | "dance" | "classes" | "record" | "archive";

export type GalleryItem =
  | { kind: "image"; id: string; category: GalleryCategory; image: Img; shape?: "circle" | "tall" | "wide" }
  | { kind: "video"; id: string; category: GalleryCategory; video: Video; shape?: "circle" | "tall" | "wide" };

/** Semi-classical dance has its own pill, so its photos never mix with the hooping ones. */
export const galleryFilters: { id: GalleryCategory | "all"; label: string }[] = [
  { id: "all", label: "Hooping & more" },
  { id: "dance", label: "Semi-classical" },
  { id: "performances", label: "Performances" },
  { id: "classes", label: "Classes" },
  { id: "record", label: "The Record" },
  { id: "archive", label: "Archive" },
];

const i = (id: string, category: GalleryCategory, image: Img, shape?: "circle" | "tall" | "wide"): GalleryItem => ({
  kind: "image",
  id,
  category,
  image,
  shape,
});
const v = (id: string, category: GalleryCategory, video: Video, shape?: "circle" | "tall" | "wide"): GalleryItem => ({
  kind: "video",
  id,
  category,
  video,
  shape,
});

export const gallery: GalleryItem[] = [
  v("v-rooftop", "performances", videos.rooftop, "tall"),
  i("medal-kiss", "record", img("ryana/portraits/ryana-medal-kiss", "Ryana kissing her India Book of Records medal"), "circle"),
  v("v-flowart", "performances", videos.flowArt),
  i("teach-laugh", "classes", img("ryana/teaching/ryana-teaching-laugh", "Ryana laughing with a young student")),
  i("pink-hoop", "performances", img("ryana/portraits/ryana-pink-hoop", "Ryana framed by a pink taped hula hoop"), "circle"),
  i("record-kit", "record", img("ryana/record/record-kit", "India Book of Records certificate and medal")),
  v("v-golden", "performances", videos.goldenHour),
  i("group", "classes", img("ryana/teaching/group-class", "Group class with colourful hoops"), "wide"),
  i("student-3", "classes", img("ryana/hooping/student-flow-3", "Student in a split holding a hoop")),
  v("v-skates", "performances", videos.skates, "tall"),
  i("record-hug", "record", img("ryana/record/record-day-hug", "Ryana with a young hooper and a record certificate")),
  v("v-class", "classes", videos.groupClass, "wide"),
  i("student-5", "classes", img("ryana/hooping/student-flow-5", "Student spinning three hoops")),
  i("record-cert", "record", img("ryana/record/ryana-record-certificate", "Ryana with her certificate"), "wide"),
  v("v-switch", "performances", videos.theSwitch),
  v("v-online", "classes", videos.online2),
  i("record-day-1", "record", img("ryana/record/record-day-1", "Young record holder with certificate")),
  i("with-students", "classes", img("ryana/teaching/ryana-with-students", "Ryana with her students")),
  v("v-studio", "performances", videos.studio),
  i("student-8", "classes", img("ryana/hooping/student-flow-8", "Student juggling hoops")),
  i("dance-birds", "dance", img("ryana/dance/dance-sunrise-birds", "Ryana dancing in red at sunrise with birds in flight"), "tall"),
  v("v-festival-stage", "performances", videos.festivalStage),
  i("dance-arches", "dance", img("ryana/dance/dance-arches", "Ryana in a silk dance saree, arms outstretched under stone arches"), "wide"),
  i("dance-mudra-sun", "dance", img("ryana/dance/dance-mudra-sun", "A hand gesture silhouetted against the sun"), "tall"),
  i("dance-silhouette", "dance", img("ryana/dance/dance-silhouette-sun", "Ryana's silhouette against the setting sun by the river")),
  i("fire-stage", "performances", img("ryana/stage/fire-hoop-stage", "Ryana spinning a fire hoop on a dark stage"), "tall"),
  v("v-teaching-festival", "classes", videos.teachingFestival),
  i("dance-boat", "dance", img("ryana/dance/dance-boat", "Ryana in a red dress posing in a boat on the river")),
  i("saree", "dance", img("ryana/portraits/ryana-saree-portrait", "Ryana in a saree against a brick wall"), "circle"),
  v("v-navarathri", "dance", videos.navarathri, "wide"),
  i("studio-hoops", "performances", img("ryana/hooping/ryana-studio-hoops", "Ryana posing with hoops in the studio")),
  i("student-11", "classes", img("ryana/hooping/student-flow-11", "A young hooper spinning hoops on her arms and waist")),
  i("dance-arches-pose", "dance", img("ryana/dance/dance-arches-pose", "Ryana in a silk dance saree, leaning into a pose between stone arches")),
  i("dance-mudra", "dance", img("ryana/dance/dance-mudra", "Ryana in a red dress holding a dance mudra by the river")),
  i("dance-ghungroo", "dance", img("ryana/dance/dance-ghungroo", "Close-up of ghungroo bells on dancing feet"), "wide"),
  i("violet-hoop", "performances", img("ryana/portraits/ryana-violet-hoop", "Ryana looking back through a violet taped hoop")),
  v("v-fire", "performances", videos.fireHoop, "tall"),
  i("trophy-night", "performances", img("ryana/stage/award-trophy-night", "Ryana at night with a trophy and certificate")),
  v("v-online-5", "classes", videos.online5),
  i("dance-arms", "dance", img("ryana/dance/dance-arms-raised", "Ryana with arms raised in a classical pose by the river")),
  i("festival-trophy", "performances", img("ryana/stage/stage-festival-trophy", "Ryana holding a trophy by a festival stage"), "wide"),
  v("v-student-stage", "classes", videos.studentStage, "tall"),
  i("dance-students", "classes", img("ryana/teaching/dance-students-1", "Two young dancers in matching dresses posing in the studio")),
  v("v-semi-classical", "dance", videos.semiClassical),
  i("spotlight", "performances", img("ryana/stage/stage-spotlight", "Ryana performing under stage lights"), "tall"),
  v("v-festival-jam", "classes", videos.festivalJam),
  i("dance-silhouette-river", "dance", img("ryana/dance/dance-silhouette-river", "Ryana's silhouette dancing on the riverbank at dusk")),
  i("evening-portrait", "performances", img("ryana/portraits/ryana-evening-portrait", "Evening portrait of Ryana"), "circle"),
  i("student-stage-photo", "classes", img("ryana/teaching/student-stage", "A young hooper performing on stage")),
  i("dance-balance", "dance", img("ryana/dance/dance-semi-classical", "Ryana balancing in a semi-classical pose by the river"), "tall"),
  i("neon-hoops", "performances", img("ryana/portraits/ryana-neon-hoops", "Ryana smiling through two neon taped hoops")),
  v("v-dance-studio", "performances", videos.danceStudio),
  i("artisia", "performances", img("ryana/stage/stage-artisia", "Ryana performing at a fine arts society show"), "wide"),
  i("fire-night", "performances", img("ryana/stage/fire-hoop-night", "Trails of fire from a spinning hoop at night")),
  v("v-childhood", "archive", videos.childhood, "wide"),
  i("dance-society-day", "archive", img("ryana/archive/archive-dance-society-day", "A college dance group photo outdoors")),
  ...archive.map((a, n) => i(`archive-${n}`, "archive", a, n === 0 ? "wide" : undefined)),
];
