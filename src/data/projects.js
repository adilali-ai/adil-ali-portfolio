/**
 * Selected Work — Projects Data
 * ------------------------------------------------------------
 * Honesty rules for this file:
 * - "Own project" cards are Adil Ali's genuine channels/projects.
 * - "Concept demonstration" cards show the format of a service.
 *   They are NOT client work: no client names, countries, years
 *   or outcome statistics may be added to them.
 * - Only verified, dated analytics may appear, in `note`.
 *
 * Fields:
 * - id: Unique string slug
 * - title: Project title
 * - category: Filter category shown on the card
 * - kind: "Own project" | "Concept demonstration"
 * - summary: Concise 1–2 sentence description
 * - note: Optional verified fact (with date) or demonstration label
 * - image: Path to preview image in /public/projects/
 * - video/poster: Optional playable concept demo in /public/videos/
 * - tags: Array of 2–4 tools or capabilities used
 * - link: "#contact" or a case-study path
 */

export const projects = [
  {
    id: "toonimals",
    title: "Toonimals — AI Animal Adventure Shorts",
    category: "AI Video",
    kind: "Own project",
    summary:
      "Adil Ali's own YouTube project: cinematic 3D animal-guardian adventure Shorts with real moving AI scenes, English voiceover and captions.",
    note: "Own channel — portfolio case study, not client work.",
    image: "/projects/concept-content-engine.svg",
    tags: ["Google Flow", "ElevenLabs", "CapCut", "YouTube Shorts"],
    link: "/case-studies/toonimals/",
  },
  {
    id: "ilm-nama",
    title: "Ilm Nama — Urdu Educational Channel",
    category: "AI Video",
    kind: "Own project",
    summary:
      "Adil Ali's own Urdu YouTube channel: educational Shorts and a long-form documentary video with animated diagrams, checked Urdu voiceover and synced Urdu subtitles.",
    note: "Own channel — portfolio case study, not client work.",
    image: "/projects/concept-dashboard.svg",
    tags: ["Remotion", "Urdu voiceover", "Whisper captions", "FFmpeg"],
    link: "/case-studies/ilm-nama/",
  },
  {
    id: "chacha-markhor",
    title: "Chacha Markhor — Talking-Animal TikTok Series",
    category: "Social Media",
    kind: "Own project",
    summary:
      "Adil Ali's own TikTok series built around a talking markhor character: short, character-led videos produced and posted on a daily rhythm.",
    note: "Own channel — portfolio case study, not client work.",
    image: "/projects/concept-property-video.svg",
    tags: ["AI character video", "TikTok", "Short-form editing"],
    link: "#contact",
  },
  {
    id: "concept-restaurant-promo",
    title: "Restaurant Promo Reel — Concept Demonstration",
    category: "Concept Demos",
    kind: "Concept demonstration",
    summary:
      "Demonstration of the promotional Reel format for a restaurant or cafe: hook, menu highlights, offer and a clear call to action for Instagram, Facebook and TikTok.",
    note: "Concept demonstration — not a client project.",
    image: "/videos/concept-restaurant.jpg",
    video: "/videos/concept-restaurant.mp4",
    poster: "/videos/concept-restaurant.jpg",
    tags: ["Promo video", "Reels", "Captions", "Voiceover"],
    link: "#contact",
  },
  {
    id: "concept-clinic-content",
    title: "Dental Clinic Promo Reel — Concept Demonstration",
    category: "Concept Demos",
    kind: "Concept demonstration",
    summary:
      "Demonstration of a promotional Reel format for a dental clinic: gentle hook, checkup and cleaning services, trust-building captions and a book-a-checkup call to action.",
    note: "Concept demonstration — not a client project.",
    image: "/videos/concept-dental-clinic.jpg",
    video: "/videos/concept-dental-clinic.mp4",
    poster: "/videos/concept-dental-clinic.jpg",
    tags: ["Shorts", "Social media management", "Educational video"],
    link: "#contact",
  },
  {
    id: "concept-real-estate-video",
    title: "Real Estate Listing Video — Concept Demonstration",
    category: "Concept Demos",
    kind: "Concept demonstration",
    summary:
      "Demonstration of a property listing video format: AI-assisted walkthrough style scenes, voiceover, captions and vertical cuts for Reels and Shorts.",
    note: "Concept demonstration — not a client project.",
    image: "/videos/concept-real-estate.jpg",
    video: "/videos/concept-real-estate.mp4",
    poster: "/videos/concept-real-estate.jpg",
    tags: ["AI video", "Property promo", "Vertical formats"],
    link: "#contact",
  },
];
