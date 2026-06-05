export type HotspotType = "info" | "video" | "navigation" | "audio" | "quiz";

export interface InfoHotspot {
  id: string;
  type: "info";
  label: string;
  tooltip: string;
  yaw: number;
  pitch: number;
  title: string;
  subtitle?: string;
  description: string;
  image?: string;
  markerImage?: string;
  galleryImages?: string[];
  didYouKnow?: string;
  resourceUrl?: string;
  downloadUrl?: string;
}

export interface VideoHotspot {
  id: string;
  type: "video";
  label: string;
  tooltip: string;
  yaw: number;
  pitch: number;
  videoUrl: string;
  videoPoster?: string;
  markerImage?: string;
  title?: string;
}

export interface NavigationHotspot {
  id: string;
  type: "navigation";
  label: string;
  tooltip: string;
  yaw: number;
  pitch: number;
  targetSceneSlug: string;
}

export interface AudioHotspot {
  id: string;
  type: "audio";
  label: string;
  tooltip: string;
  yaw: number;
  pitch: number;
  audioUrl: string;
  title?: string;
}

export interface QuizHotspot {
  id: string;
  type: "quiz";
  label: string;
  tooltip: string;
  yaw: number;
  pitch: number;
  quizQuestion: string;
  quizAnswers: string[];
  correctAnswer: number;
  answerExplanation: string;
}

export type Hotspot =
  | InfoHotspot
  | VideoHotspot
  | NavigationHotspot
  | AudioHotspot
  | QuizHotspot;

export interface Scene {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  thumbnailImage: string;
  panoramaImage: string;
  initialYaw: number;
  initialPitch: number;
  hotspots: Hotspot[];
}

export const scenes: Scene[] = [
  {
    id: "facade",
    slug: "facade",
    title: "Facade",
    shortDescription: "The entrance of Science XPdition.",
    thumbnailImage: "/360/01_Facade.jpg",
    panoramaImage: "/360/01_Facade.jpg",
    initialYaw: 0,
    initialPitch: 0,
    hotspots: [
      {
        id: "facade-video-1",
        type: "video",
        label: "Watch: Science XPdition Intro",
        tooltip: "Watch a video about Science XPdition",
        yaw: 0.5,
        pitch: -0.1,
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        videoPoster: "",
        markerImage: "/360/01_Facade.jpg",
        title: "Science XPdition — Virtual Tour Introduction",
      },
    ],
  },
  {
    id: "souvenir",
    slug: "souvenir",
    title: "Souvenir Shop",
    shortDescription: "Pick up a memento from your visit.",
    thumbnailImage: "/360/02_Souvenir.jpg",
    panoramaImage: "/360/02_Souvenir.jpg",
    initialYaw: 0,
    initialPitch: 0,
    hotspots: [],
  },
  {
    id: "orientation-area",
    slug: "orientation-area",
    title: "Orientation Area",
    shortDescription: "Get your bearings before exploring.",
    thumbnailImage: "/360/03_Orientation_Area.jpg",
    panoramaImage: "/360/03_Orientation_Area.jpg",
    initialYaw: 0,
    initialPitch: 0,
    hotspots: [],
  },
  {
    id: "applied-science-01",
    slug: "applied-science-01",
    title: "Applied Science I",
    shortDescription: "Discover practical applications of science.",
    thumbnailImage: "/360/04_Applied_Science01.jpg",
    panoramaImage: "/360/04_Applied_Science01.jpg",
    initialYaw: 0,
    initialPitch: 0,
    hotspots: [
      {
        id: "applied-science-01-video-1",
        type: "video",
        label: "Watch Video",
        tooltip: "Watch a video about this exhibit",
        yaw: 1.622,
        pitch: -0.047,
        videoUrl: "https://www.youtube.com/watch?v=REPLACE_WITH_REAL_ID",
        videoPoster: "",
        title: "Applied Science — Exhibit Video",
      },
    ],
  },
  {
    id: "applied-science-02",
    slug: "applied-science-02",
    title: "Applied Science II",
    shortDescription: "Explore more applied science exhibits.",
    thumbnailImage: "/360/05_Applied_Science02.jpg",
    panoramaImage: "/360/05_Applied_Science02.jpg",
    initialYaw: 0,
    initialPitch: 0,
    hotspots: [],
  },
  {
    id: "applied-science-03",
    slug: "applied-science-03",
    title: "Applied Science III",
    shortDescription: "The final applied science exhibit area.",
    thumbnailImage: "/360/06_Applied_Science03.jpg",
    panoramaImage: "/360/06_Applied_Science03.jpg",
    initialYaw: 0,
    initialPitch: 0,
    hotspots: [],
  },
  {
    id: "biological-specimens-01",
    slug: "biological-specimens-01",
    title: "Biological Specimens I",
    shortDescription: "Explore preserved biological specimens.",
    thumbnailImage: "/360/07_Biological_Specimens01.jpg",
    panoramaImage: "/360/07_Biological_Specimens01.jpg",
    initialYaw: 0,
    initialPitch: 0,
    hotspots: [],
  },
  {
    id: "biological-specimens-02",
    slug: "biological-specimens-02",
    title: "Biological Specimens II",
    shortDescription: "More fascinating biological exhibits.",
    thumbnailImage: "/360/08_Biological_Specimens02.jpg",
    panoramaImage: "/360/08_Biological_Specimens02.jpg",
    initialYaw: 0,
    initialPitch: 0,
    hotspots: [],
  },
  {
    id: "biological-specimens-03",
    slug: "biological-specimens-03",
    title: "Biological Specimens III",
    shortDescription: "Discover unique biological specimens.",
    thumbnailImage: "/360/09_Biological_Specimens03.jpg",
    panoramaImage: "/360/09_Biological_Specimens03.jpg",
    initialYaw: 0,
    initialPitch: 0,
    hotspots: [
      {
        id: "bio-specimens-03-video-1",
        type: "video",
        label: "Biological Specimens III",
        tooltip: "Watch the exhibit video",
        yaw: 0,
        pitch: -0.1,
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        markerImage: "/360/09_Biological_Specimens03.jpg",
        title: "Biological Specimens III",
      },
    ],
  },
  {
    id: "biological-specimens-04",
    slug: "biological-specimens-04",
    title: "Biological Specimens IV",
    shortDescription: "The final biological specimens exhibit.",
    thumbnailImage: "/360/10_Biological_Specimens04.jpg",
    panoramaImage: "/360/10_Biological_Specimens04.jpg",
    initialYaw: 0,
    initialPitch: 0,
    hotspots: [],
  },
  {
    id: "laboratory-experiments-01",
    slug: "laboratory-experiments-01",
    title: "Laboratory Experiments I",
    shortDescription: "Step into the science laboratory.",
    thumbnailImage: "/360/11_Laboratory_Experiments01.jpg",
    panoramaImage: "/360/11_Laboratory_Experiments01.jpg",
    initialYaw: 0,
    initialPitch: 0,
    hotspots: [],
  },
  {
    id: "laboratory-experiments-02",
    slug: "laboratory-experiments-02",
    title: "Laboratory Experiments II",
    shortDescription: "More hands-on laboratory science.",
    thumbnailImage: "/360/12_Laboratory_Experiments02.jpg",
    panoramaImage: "/360/12_Laboratory_Experiments02.jpg",
    initialYaw: 0,
    initialPitch: 0,
    hotspots: [],
  },
  {
    id: "laboratory-experiments-03",
    slug: "laboratory-experiments-03",
    title: "Laboratory Experiments III",
    shortDescription: "Advanced laboratory experiments.",
    thumbnailImage: "/360/13_Laboratory_Experiments03.jpg",
    panoramaImage: "/360/13_Laboratory_Experiments03.jpg",
    initialYaw: 0,
    initialPitch: 0,
    hotspots: [],
  },
  {
    id: "laboratory-experiments-04",
    slug: "laboratory-experiments-04",
    title: "Laboratory Experiments IV",
    shortDescription: "The final laboratory experiments area.",
    thumbnailImage: "/360/14_Laboratory_Experiments04.jpg",
    panoramaImage: "/360/14_Laboratory_Experiments04.jpg",
    initialYaw: 0,
    initialPitch: 0,
    hotspots: [],
  },
  {
    id: "astronomy-space-01",
    slug: "astronomy-space-01",
    title: "Astronomy & Space Science I",
    shortDescription: "Journey through the cosmos.",
    thumbnailImage: "/360/15_Astronomy_Space01.jpg",
    panoramaImage: "/360/15_Astronomy_Space01.jpg",
    initialYaw: 0,
    initialPitch: 0,
    hotspots: [],
  },
  {
    id: "astronomy-space-02",
    slug: "astronomy-space-02",
    title: "Astronomy & Space Science II",
    shortDescription: "Explore deep space exhibits.",
    thumbnailImage: "/360/16_Astronomy_Space02.jpg",
    panoramaImage: "/360/16_Astronomy_Space02.jpg",
    initialYaw: 0,
    initialPitch: 0,
    hotspots: [],
  },
  {
    id: "astronomy-space-03",
    slug: "astronomy-space-03",
    title: "Astronomy & Space Science III",
    shortDescription: "The final astronomy exhibit area.",
    thumbnailImage: "/360/17_Astronomy_Space03.jpg",
    panoramaImage: "/360/17_Astronomy_Space03.jpg",
    initialYaw: 0,
    initialPitch: 0,
    hotspots: [],
  },
];

export interface SceneGroup {
  id: string;
  title: string;
  description: string;
  thumbnailImage: string;
  firstSceneSlug: string;
  sceneSlugs: string[];
}

export const sceneGroups: SceneGroup[] = [
  {
    id: "facade",
    title: "Facade",
    description: "The entrance of Science XPdition.",
    thumbnailImage: "/360/01_Facade.jpg",
    firstSceneSlug: "facade",
    sceneSlugs: ["facade"],
  },
  {
    id: "souvenir",
    title: "Souvenir Shop",
    description: "Pick up a memento from your visit.",
    thumbnailImage: "/360/02_Souvenir.jpg",
    firstSceneSlug: "souvenir",
    sceneSlugs: ["souvenir"],
  },
  {
    id: "orientation-area",
    title: "Orientation Area",
    description: "Get your bearings before exploring.",
    thumbnailImage: "/360/03_Orientation_Area.jpg",
    firstSceneSlug: "orientation-area",
    sceneSlugs: ["orientation-area"],
  },
  {
    id: "applied-science",
    title: "Applied Science",
    description: "Discover practical applications of science.",
    thumbnailImage: "/360/04_Applied_Science01.jpg",
    firstSceneSlug: "applied-science-01",
    sceneSlugs: [
      "applied-science-01",
      "applied-science-02",
      "applied-science-03",
    ],
  },
  {
    id: "biological-specimens",
    title: "Biological Specimens",
    description: "Explore preserved biological specimens.",
    thumbnailImage: "/360/07_Biological_Specimens01.jpg",
    firstSceneSlug: "biological-specimens-01",
    sceneSlugs: [
      "biological-specimens-01",
      "biological-specimens-02",
      "biological-specimens-03",
      "biological-specimens-04",
    ],
  },
  {
    id: "laboratory-experiments",
    title: "Laboratory Experiments",
    description: "Step into the science laboratory.",
    thumbnailImage: "/360/11_Laboratory_Experiments01.jpg",
    firstSceneSlug: "laboratory-experiments-01",
    sceneSlugs: [
      "laboratory-experiments-01",
      "laboratory-experiments-02",
      "laboratory-experiments-03",
      "laboratory-experiments-04",
    ],
  },
  {
    id: "astronomy-space",
    title: "Astronomy & Space Science",
    description: "Journey through the cosmos.",
    thumbnailImage: "/360/15_Astronomy_Space01.jpg",
    firstSceneSlug: "astronomy-space-01",
    sceneSlugs: [
      "astronomy-space-01",
      "astronomy-space-02",
      "astronomy-space-03",
    ],
  },
];

export function getSceneBySlug(slug: string): Scene | undefined {
  return scenes.find((scene) => scene.slug === slug);
}

export function getGroupBySceneSlug(slug: string): SceneGroup | undefined {
  return sceneGroups.find((g) => g.sceneSlugs.includes(slug));
}

export function getSiblingScenes(slug: string): Scene[] {
  const group = getGroupBySceneSlug(slug);
  if (!group) return [];
  return group.sceneSlugs
    .map((s) => scenes.find((scene) => scene.slug === s))
    .filter(Boolean) as Scene[];
}

export function getNextScene(currentSlug: string): Scene | undefined {
  const currentIndex = scenes.findIndex((scene) => scene.slug === currentSlug);
  if (currentIndex === -1 || currentIndex === scenes.length - 1)
    return undefined;
  return scenes[currentIndex + 1];
}

export function getPreviousScene(currentSlug: string): Scene | undefined {
  const currentIndex = scenes.findIndex((scene) => scene.slug === currentSlug);
  if (currentIndex <= 0) return undefined;
  return scenes[currentIndex - 1];
}

export function getAllSceneSlugs(): string[] {
  return scenes.map((scene) => scene.slug);
}
