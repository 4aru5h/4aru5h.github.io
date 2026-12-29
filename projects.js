/*
 * The project list for 4aru5h.github.io.
 *
 * Cards render in the order listed here.
 *
 *   slug  Repo name / folder on GitHub Pages. The card links to /<slug>/
 *   name  Title shown on the card
 *   blurb One or two short sentences
 *   tags  A few short lowercase words (optional)
 *   icon  bolt | people | spark | cube | wave | grid   (see ICONS in app.js)
 *   tone  tomato | blue | green | sun                  (card accent colour)
 *   url   Optional. Full URL, only if the project lives somewhere other than /<slug>/
 */
window.PROJECTS = [
  {
    slug: "caliper-lite",
    name: "Caliper Lite",
    blurb:
      "Checks a website and its email domain for security mistakes, scores each one, and explains it in plain language. Written in Rust.",
    tags: ["security", "rust", "cli"],
    icon: "spark",
    tone: "sun",
    url: "https://github.com/4aru5h/caliper-lite"
  },
  {
    slug: "bolt-lang",
    name: "bolt-lang",
    blurb:
      "A toy dynamically typed programming language in TypeScript, with a browser playground.",
    tags: ["language", "playground", "typescript"],
    icon: "bolt",
    tone: "blue",
    url: "https://boltlang.vercel.app"
  },
  {
    slug: "sns-vocal-pitch-corrector",
    name: "SNS Vocal Pitch Corrector",
    blurb:
      "Vocal pitch correction in base MATLAB without toolboxes. YIN pitch detection, Wiener noise reduction, and TD-PSOLA resynthesis.",
    tags: ["dsp", "matlab", "audio", "signals-and-systems"],
    icon: "wave",
    tone: "green",
    url: "https://github.com/4aru5h/sns-vocal-pitch-corrector"
  },
  {
    slug: "Cybersecurity-Automation-And-Intelligent-Threat-Detection",
    name: "Cybersecurity Capstone",
    blurb:
      "Security tools and automation: multithreaded port scanner, threat intel enrichment, ML anomaly detection, and a Flask API.",
    tags: ["security", "ml", "python", "devsecops"],
    icon: "grid",
    tone: "tomato",
    url: "https://github.com/4aru5h/Cybersecurity-Automation-And-Intelligent-Threat-Detection"
  }
];
