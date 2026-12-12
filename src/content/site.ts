/* All site copy and records in one place. The page renders this as server HTML,
   and the canvas engines read the same data on the client.

   Rules (from Arun, binding):
   - NDA: the graphitization research is described only at the public level. No
     temperatures, yields, additives, run data or unpublished figures. The one
     exception is the published AIChE 2026 poster: its own figures may be quoted, and
     the poster itself is shown (Arun's decision, 3 Dec 2026). Never the additive.
   - Honest scope: co-founder means co-founder; ROV is the GNC subteam scope and is
     validated in simulation, not in water; Aggies Invent and SEC Ignite were
     design-and-pitch competitions ("proposed", never "built"); MakeLive is a fork and
     the HEIC plug-in is a merge of upstream work.
   - No new numbers: only figures already in his records.
   - No phone number, address, revenue or other sensitive details.
   - No em dashes in site copy. */

import { CATALOG, type CatalogRow } from "./catalog";

export type Link = [label: string, href: string];

export const SITE = {
  name: "Arun Vaithianathan",
  url: "https://akvaithi.page",
  title: "Arun Vaithianathan · Chemical engineering, software, photography",
  description:
    "Chemical engineering student at Texas A&M. Battery graphite research on an ARPA-E project, the XRD analysis tool his lab uses, ROV guidance and control, two co-founded products, and photography since 2020.",
  location: "College Station, Texas",
  email: "akvaithi.tech@gmail.com",
  links: {
    email: "mailto:akvaithi.tech@gmail.com",
    resume: "/resume.pdf",
    github: "https://github.com/akvaithi",
    linkedin: "https://linkedin.com/in/akvaithi",
    youtube: "https://www.youtube.com/@akvaithi",
    instagram: "https://www.instagram.com/akvaithi.hdr/",
    cloud9: "/creative/cloud9",
  },
};

/* The intro: five chapters that rise in word by word over the carbon story. */
export const WORDS = {
  sub: "Chemical engineering, Texas A&M, 3.92 GPA. Process engineer co-op at Resollant in spring 2027, then R&D intern at PepsiCo.",
  k1: "Research",
  h1: "Battery-grade graphite from petroleum coke.",
  k2: "Software",
  h2: "The XRD tool my lab uses for its graphitization data.",
  k3: "Photography",
  h3: "Portraits, events and landscapes since 2020.",
  k4: "The work",
  h4: "Research, software and photographs.",
  p4: "I started in computer science and switched to chemical engineering, but kept the habit: when the lab needs a faster way to read XRD scans, I write the tool.",
  /* three facts a visitor should leave with, on the first screen */
  facts: ["ARPA-E research on battery graphite", "AIChE 2026 poster, 1st place", "Resollant, then PepsiCo, in 2027"],
};

/* The final print of the intro: Arun, landscape 3:2, room on the left for the text. */
export const PORTRAIT = {
  src: "/site/portrait.webp",
  credit: "Portrait · Grand Central Terminal, New York",
};

/* Project cards draw a drawing of their own (src/engine/motifs.js); the older generic motifs remain
   for experience sheets without a photo. */
export type Motif =
  | "graphite" | "xrd" | "simulation" | "lunar" | "researchfinder" | "refraction" | "rov" | "photogrammetry" | "jpghdr"
  | "halo" | "modustep" | "chemdata" | "synth"
  | "layers" | "peak" | "curves" | "bars" | "lattice" | "wave" | "mesh" | "dots" | "gain";

export type Plate = { t: string; r: string; m: string; motif: Motif };

/* An image in a sheet: built by scripts/build-sheet-images.mjs into public/site/proj/<slug>/NN.webp
   (and NN.480.webp for the strip). */
export type SheetPhoto = { src: string; alt: string; caption: string; pdf?: string; hdr?: string };
const shot = (slug: string, n: number, alt: string, caption = alt, pdf?: string): SheetPhoto => ({
  src: `/site/proj/${slug}/${String(n).padStart(2, "0")}.webp`,
  alt,
  caption,
  ...(pdf ? { pdf } : {}),
});

/* The AIChE 2026 poster, as presented, and the group's paper it builds on (Arun is not an author). */
const POSTER_PDF = "/site/docs/aiche-2026-poster.pdf";
const POSTER_ALT =
  "Arun's AIChE 2026 poster, Mapping the Catalytic Graphitization of Petroleum Coke with an Automated XRD Analysis Tool";
const PAPER: Link = ["Group paper (Banavath et al. 2026)", "https://doi.org/10.1038/s44296-026-00115-w"];

export type Sheet = {
  slug: string;
  role: string;
  sum: string;
  built: string[];
  res: string[];
  stack: string[];
  note?: string;
  links: Link[];
  /* said in place of links when the work is not public */
  priv?: string;
  /* the media strip, each opening in the lightbox. On an experience sheet the first photo is also
     View A; a project's View A is always its own drawing. */
  photos?: SheetPhoto[];
};

export type Project = Plate & Sheet;

/* Sources, checked 3 Dec 2026: the repos in ~/Developer (READMEs, commit authors, releases), Synth
   (master resume, LinkedIn export of 30 Nov, binding honest-scope notes). */
export const PROJECTS: Project[] = [
  {
    slug: "graphite",
    t: "Battery graphite from petroleum coke",
    r: "Undergraduate researcher on an ARPA-E project with NETL and Oxbow Carbon. AIChE 2026 poster, 1st place.",
    m: "Research · 2026 to now",
    motif: "graphite",
    role: "Undergraduate researcher, Green Lab, Texas A&M",
    sum: "Research on turning petroleum coke, a refinery byproduct, into graphite good enough for battery anodes, by catalytic graphitization. Part of an ARPA-E project with the DOE National Energy Technology Laboratory and Oxbow Carbon.",
    built: [
      "Synthesis end to end: ball milling, catalyst mixing, pellet pressing, tube-furnace runs and acid washing",
      "X-ray diffraction on my own samples",
      "The XRD analysis tool the lab now uses for its graphitization values",
      "Residence-time modelling for an industrial calciner, and binder-free pellet forming routes for scale-up",
    ],
    res: [
      "AIChE 2026 Undergraduate Student Poster Competition, 1st place",
      "On the poster: degree of graphitization rises from 82% at 1000 °C to about 97% at 1200 °C, then levels off (5 h hold)",
    ],
    stack: ["XRD", "Tube furnace", "Ball milling", "Python"],
    note: "Only the figures on the published poster appear here; the rest waits for the group's patent process.",
    links: [["Poster (PDF)", POSTER_PDF], PAPER],
    photos: [
      shot("graphite", 1, "Arun at poster board 465 at the AIChE 2026 Annual Student Conference in Minneapolis", "At the poster, AIChE 2026"),
      shot("graphite", 2, POSTER_ALT, "AIChE 2026 poster, 1st place", POSTER_PDF),
      shot("graphite", 3, "Arun beside the AIChE Minneapolis 2026 sign", "AIChE 2026, Minneapolis"),
    ],
  },
  {
    slug: "xrd",
    t: "XRD Degree-of-Graphitization Analyzer",
    r: "One analysis engine with four front-ends, adopted by the lab. Python and Swift versions proven identical by parity tests.",
    m: "Python · Swift · C# · Docker",
    motif: "xrd",
    role: "Sole author · shipped, in lab use",
    sum: "Computes the degree of graphitization from XRD scans with the NETL method, replacing a slow, analyst-dependent manual peak fit with one deterministic engine.",
    built: [
      "One analysis engine with four front-ends: batch CLI, web app in Docker, native macOS in Swift, native Windows in C#",
      "Parity tests that prove the Python and Swift versions give identical numbers",
      "Uncertainty bounds, a crystallinity index, internal-standard calibration and a residual-catalyst flag",
      "A synthetic demo dataset with a known answer, so the tool can be shown without lab data",
    ],
    res: [
      "Matches expert hand fits with a median gap of 0.8% in degree of graphitization, and never reports a value above 100%",
      "Adopted by the lab as its source of values",
      "The poster on it won 1st place at AIChE 2026",
    ],
    stack: ["Python", "SciPy", "Swift", "C# / WinUI 3", "Docker"],
    links: [
      ["Live tool", "https://xrd.akvaithi.page"],
      ["Code", "https://github.com/akvaithi/xrd-graphitization-analyzer"],
      ["Releases", "https://github.com/akvaithi/xrd-graphitization-analyzer/releases"],
      ["Poster (PDF)", POSTER_PDF],
    ],
    photos: [
      shot("xrd", 1, "The analyzer's Analyze tab: a fitted (002) peak and its degree of graphitization, on a synthetic demo scan", "Analyze tab, on a synthetic demo scan (not lab data)"),
      shot("xrd", 2, POSTER_ALT, "AIChE 2026 poster, 1st place", POSTER_PDF),
      shot("xrd", 3, "Arun at poster board 465 at the AIChE 2026 Annual Student Conference in Minneapolis", "At the poster, AIChE 2026"),
    ],
  },
  {
    slug: "simulation",
    t: "Graphitization simulation",
    r: "A model of the process, built to test where the standard graphitization measure falls short.",
    m: "Python · ODE kinetics · Docker",
    motif: "simulation",
    role: "Sole author · active",
    sum: "A model of the graphitization process, built to test a weak spot in the standard measure: it reads peak position only, so it can look high while a lot of disordered carbon is left.",
    built: [
      "A mass balance across the whole process",
      "An XRD forward model calibrated against the same engine used on real scans",
      "Modelled TGA and DTG burn-off curves, as a way to separate disordered from graphitic carbon",
      "An interactive slider dashboard",
    ],
    res: ["A research question I came up with, not assigned work"],
    stack: ["Python", "ODE kinetics", "Docker"],
    note: "Described here without data or code while the group's patent process runs.",
    links: [],
    priv: "Code is private while the group's patent process runs.",
  },
  {
    slug: "lunar",
    t: "Lunar Regolith Battery",
    r: "NASA ORBIT Challenge, Space track. A solid-oxide iron-oxygen battery for the lunar night, built from what a lunar oxygen plant already makes.",
    m: "NASA ORBIT · 2026 to 2027",
    motif: "lunar",
    role: "Team member, NASA ORBIT Challenge 2026 to 2027",
    sum: "A team of four designing energy storage for the two-week lunar night. A bed of iron recovered from regolith oxidizes at night and is reduced again by day; a thin ceramic oxide-ion cell turns that reaction into electricity, sharing the oxygen plant's tank and waste heat.",
    built: [
      "A materials and chemistry survey of storage options beyond graphite",
      "A thermodynamic screen of electrochemical couples made from lunar elements",
      "A design model of the high-temperature regolith cell, with optimization",
      "Four follow-up studies: thermally assisted charging, reversible oxygen-plant electrolysis, a screen for calcium conductors, and a vacuum-melt electrolyte route",
    ],
    res: ["Phase 1 overview paper due 14 December 2026", "Faculty advisor from the department"],
    stack: ["Python", "Thermodynamics", "Electrochemistry", "Process modelling"],
    note: "A team project at the proposal stage; model results stay off this page until the Phase 1 paper is in.",
    links: [],
  },
  {
    slug: "rov",
    t: "Team Oceanus ROV, guidance and control",
    r: "I lead the GNC subteam: control software, simulation and camera-based station keeping for an 8-thruster, 6-DoF vectored ROV.",
    m: "ArduSub · MAVLink · Pi 5",
    motif: "rov",
    role: "Engineering lead, GNC subteam, Team Oceanus (MATE ROV)",
    sum: "Guidance, navigation and control for an 8-thruster, fully 6-DoF vectored underwater vehicle on a Raspberry Pi 5 and Blue Robotics Navigator, tested in a simulation that runs the real ArduSub firmware before anything touches hardware.",
    built: [
      "An ArduSub SITL simulation of the vehicle's custom 6-DoF frame, so the same mixing, PID loops and MAVLink commands carry over to the Navigator stack",
      "Camera-based station keeping that needs no DVL",
      "A bench-tuned PID attitude loop, validated in simulation before hardware",
      "A single-board-computer trade study weighing cost, heat and throughput against the bandwidth photogrammetry and turbidity sensing need, and the controller for the team's profiling float",
    ],
    res: [
      "In simulation, station keeping holds within about 1 cm against currents up to 0.5 m/s",
      "Passes the Task 1.3 judging condition for 48 s in simulation",
      "Validated in simulation, ahead of water testing",
    ],
    stack: ["ArduSub", "BlueOS", "MAVLink", "Raspberry Pi 5", "Python"],
    note: "Team repo; my part is the GNC subteam scope.",
    links: [
      ["Team repo", "https://github.com/ThinkTank-TAMU/TAMU-Oceanus"],
      ["SITL simulation", "https://github.com/ThinkTank-TAMU/TAMU-Oceanus/tree/main/01_Subteams/GNC/ROV/SITL-Simulation"],
    ],
    photos: [
      shot("rov", 1, "The team's ROV frame on a workbench, with its thrusters mounted", "The vehicle on the bench"),
      shot("rov", 2, "Plot of vision station keeping in simulation: distance from the target square stays well inside the 13 cm task limit as the current changes", "Vision station keeping, Task 1.3, in SITL"),
      shot("rov", 3, "SITL dashboard of a simulated run: path, depth, attitude, thruster outputs, power and speed", "A full SITL run with the team's thrusters"),
      shot("rov", 4, "SITL dashboard of a run that drifts in a current, then holds station under PID control", "Current compensation in SITL"),
      shot("rov", 5, "The ROV frame from another angle", "The frame"),
      shot("rov", 6, "Close-up of a thruster mounted in the frame", "A vectored thruster"),
      shot("rov", 7, "Close-up of a thruster opening in the frame", "Thruster detail"),
      shot("rov", 8, "The assembled frame from the side", "The frame, assembled"),
    ],
  },
  {
    slug: "photogrammetry",
    t: "Photogrammetry Studio",
    r: "Turns live ROV video into a textured 3D mesh.",
    m: "Python · OpenCV · Object Capture",
    motif: "photogrammetry",
    role: "Sole author · shipped",
    sum: "A desktop app that turns the ROV's live video into a textured 3D mesh, so an operator can scan an object underwater and get a usable model in a few minutes.",
    built: [
      "Captures frames that pass sharpness, novelty and framing checks, up to 12 MP from a 4K feed",
      "Reconstructs with Apple Object Capture on a Mac, or RealityScan or Meshroom on Windows and Linux",
      "Multithreaded so capture never stalls the live preview",
    ],
    res: ["Release v0.3.0", "Prebuilt macOS app and a Windows installer"],
    stack: ["Python", "PyQt6", "OpenCV", "Swift", "RealityKit"],
    note: "Capture runs anywhere; the reconstruction engine is chosen per platform.",
    links: [
      ["Code", "https://github.com/akvaithi/MATE-ROV-Photogrammetry"],
      ["Releases", "https://github.com/akvaithi/MATE-ROV-Photogrammetry/releases"],
    ],
    photos: [
      shot("photogrammetry", 1, "The team's ROV frame, the vehicle the app scans from", "The vehicle it scans from"),
      shot("photogrammetry", 2, "Test capture: a small object on a bottle, photographed from one side", "Test capture, 1 of 4"),
      shot("photogrammetry", 3, "The same object from another angle", "Test capture, 2 of 4"),
      shot("photogrammetry", 4, "The same object from a third angle", "Test capture, 3 of 4"),
      shot("photogrammetry", 5, "The same object from a fourth angle", "Test capture, 4 of 4"),
    ],
  },
  {
    slug: "researchfinder",
    t: "STEM Research Finder",
    r: "Co-founder. Matches students to faculty by research interest. 9,088 faculty across 9 universities; 3,000+ users.",
    m: "FastAPI · Claude API · React",
    motif: "researchfinder",
    role: "Co-founder",
    sum: "Matches students to faculty by the research they want to do, then drafts a personal outreach email in one click. It started as the Aggie Research Finder at Texas A&M and now covers nine universities, each with its own branded site.",
    built: [
      "Crawlers and a faculty index across nine schools: Texas A&M, Rice, UT Austin, UT Dallas, MIT, Harvard, Michigan, UCLA and Florida, each with its own branded site",
      "Matching that reads resumes with Refraction AI's evidence engine, steered by the student's interests",
      "NSF grants and Google Scholar links on faculty profiles",
      "Self-hosted, with cookieless analytics",
    ],
    res: ["9,088 faculty across 9 universities", "3,000+ users"],
    stack: ["FastAPI", "SQLAlchemy", "Claude API", "React", "Playwright"],
    links: [["Site", "https://stemresearchfinder.tech"]],
    photos: [
      shot("researchfinder", 1, "The Texas A&M site: Find where your curiosity belongs", "Texas A&M"),
      shot("researchfinder", 2, "The landing page with a map of the universities it covers", "Landing page"),
      shot("researchfinder", 3, "The page for picking a university", "Pick your university"),
      shot("researchfinder", 4, "The MIT site", "MIT"),
      shot("researchfinder", 5, "Arun and Aditya at the STEM Research Finder booth, with the poster on an easel and the site open on a laptop", "The booth"),
      shot("researchfinder", 6, "STEM Research Finder poster: find your research lab, with how it works and coverage figures", "The poster"),
    ],
  },
  {
    slug: "refraction",
    t: "Refraction AI",
    r: "Co-founder. An applicant tracker for small teams that quotes the resume lines behind each requirement, and never ranks anyone.",
    m: "Python · FastAPI · rules engine",
    motif: "refraction",
    role: "Co-founder · in development",
    sum: "An applicant tracker for small teams hiring interns and juniors: startups, research labs and student organizations. For each requirement the hiring manager writes, it quotes the resume lines that prove it, and when a resume leaves something out, it asks the candidate instead of guessing.",
    built: [
      "A deterministic evidence engine: rules plus a map of 230 skills and how they relate",
      "A pipeline board, and specific follow-up questions to candidates",
      "Rejections held until the candidate answers or the reply window closes",
    ],
    res: [
      "No AI model at runtime, so the same resume always gets the same answer",
      "Reads resumes for STEM Research Finder's matching",
      "A person makes every decision",
    ],
    stack: ["Python", "FastAPI", "SQLite / Postgres"],
    links: [["Site", "https://refractionai.tech"]],
    photos: [shot("refraction", 1, "Refraction AI wordmark beside a prism splitting light", "Refraction AI")],
  },
  {
    slug: "halo",
    t: "Operation Halo",
    r: "Aggies Invent with ExxonMobil, 3rd place, team lead. A proposed interlock that stops heavy equipment before it strikes a worker.",
    m: "Design proposal · Nov 2025",
    motif: "halo",
    role: "Team lead, Aggies Invent: ExxonMobil Engineered for Safety",
    sum: "A 48-hour design sprint on struck-by incidents around cranes, forklifts, excavators and oilfield trucks. We proposed a warning zone and a critical zone around each machine, sensed by edge-AI cameras and ultra-wideband tags in hard hats, that stops the machine through the E-stop it already has.",
    built: [
      "Proposed a SIL-rated interlock with two-out-of-two voting, to ISO 13849-1",
      "Tied into the equipment's existing E-stop over SAE J1939, so rental fleets need no modification",
      "Separate deployments for upstream (mobile, magnet-mount) and downstream (fixed network) sites, within hazardous-location limits",
    ],
    res: ["3rd place overall", "Team lead"],
    stack: ["SIL", "ISO 13849-1", "SAE J1939", "UWB", "Edge AI"],
    note: "A design-and-pitch competition: a proposal, not built hardware.",
    links: [],
    photos: [
      shot("halo", 1, "The team holding the third-place check at Aggies Invent", "3rd place, Aggies Invent"),
      shot("halo", 2, "Operation Halo title slide: Ensuring Safety, Fueling the Future", "The pitch"),
      shot("halo", 3, "Slide on the problem: heavy machinery colliding with workers on oil and gas sites", "The problem"),
      shot("halo", 4, "Slide on the need: a proximity detection system, covering blind spots, visibility and communication", "The need"),
      shot("halo", 5, "Slide of design requirements: automatic stop, reliable detection, extreme conditions, affordable, plug and play", "Design requirements"),
      shot("halo", 6, "Slide comparing RFID chips, LiDAR and Halo's cameras with ultra-wideband trackers against the requirements", "Our solution"),
      shot("halo", 7, "Slide of the prototype: AI camera, smart hard hat, operator receiver and auto-stop module", "The proposed system"),
      shot("halo", 8, "Slide of key features: 360 degree camera detection, a dual trigger system, a self-learning model, fully offline", "Key features"),
      shot("halo", 9, "Detection demo on a rendered test scene: a forklift and a worker boxed, simulated distance 39.6 ft", "Detection demo, far"),
      shot("halo", 10, "The same demo with the forklift closing in, simulated distance 9.6 ft", "Detection demo, close"),
      shot("halo", 11, "The demo's alarm frame: STOP! DANGER! across the top as the forklift nears the worker", "The stop alarm"),
    ],
  },
  {
    slug: "modustep",
    t: "ModuStep",
    r: "SEC Ignite with Chart Industries, 2nd place. A rolling access platform for air-cooled heat exchanger maintenance, co-designed.",
    m: "Design proposal · Nov 2025",
    motif: "modustep",
    role: "Co-designer, SEC Ignite engineering design competition",
    sum: "A modular access platform that removes fall hazards and equipment damage during maintenance on air-cooled heat exchangers. It rolls on flanged wheels along the exchanger's existing frame beams, so a worker's weight never rests on the fragile louvers.",
    built: [
      "A rolling aluminum platform that spans the exchanger's width",
      "Structural checks for a 300 lb operator, against a 2x minimum factor of safety",
      "A bill of materials, and a stair module with side guide wheels for lateral stability",
      "Designed to OSHA walking-working surface standards",
    ],
    res: ["2nd place overall", "Primary beam yield safety factor of 12.5"],
    stack: ["Structural analysis", "OSHA 1910 Subpart D", "BOM"],
    note: "A design-and-pitch competition: a proposal, not built hardware.",
    links: [],
    photos: [
      shot("modustep", 1, "The SEC Ignite team holding their certificates", "2nd place, SEC Ignite"),
      shot("modustep", 2, "ModuStep title slide", "The pitch"),
      shot("modustep", 3, "Slide on the problem: technicians walk on exchanger louvers to reach rod connections", "The problem"),
      shot("modustep", 4, "Slide of core objectives: safety first, the existing structure carries the load, modular and reusable", "Objectives"),
      shot("modustep", 5, "Slide introducing ModuStep: a rolling platform spanning the exchanger", "The platform"),
      shot("modustep", 6, "Slide comparing ModuStep with scaffolding, scissor lifts and walkway systems", "Competitive landscape"),
      shot("modustep", 7, "Slide of key elements, modularity and safety features", "Overview"),
    ],
  },
  {
    slug: "chemdata",
    t: "ChemData MCP",
    r: "Sourced chemical-engineering property data for AI agents, and a benchmark of whether it beats web search and the textbook.",
    m: "Python · MCP · CoolProp",
    motif: "chemdata",
    role: "Sole author · paper in draft",
    sum: "An MCP server that gives language-model agents chemical-engineering property data with its units, source, citation and status, and answers \"no data\" with a reason instead of guessing. A pre-registered benchmark measures whether it beats no tools, web search or a textbook PDF.",
    built: [
      "Tools for compounds, pure-component constants, reference equations of state, saturation and mixtures, each value cited",
      "Mixture properties guarded by the phase envelope, with measured data where it exists",
      "A locked set of 194 benchmark questions and a pre-registered analysis plan",
      "Runs with Claude or with a local model, fully offline if needed",
    ],
    res: ["Scores accuracy, error size, confident wrong answers, tokens, cost and latency", "Paper in draft"],
    stack: ["Python", "MCP", "CoolProp", "thermo", "NIST ThermoML"],
    note: "Results stay off this page until the paper is out.",
    links: [],
    priv: "Code is private until the paper is out.",
  },
  {
    slug: "synth",
    t: "Synth and akvcloud",
    r: "A self-hosted personal assistant over my own mail, calendar and documents, on a home server I built and run.",
    m: "Python · Swift · SvelteKit · local models",
    motif: "synth",
    role: "Sole author · in daily use",
    sum: "Synth remembers my mail, messages, calendar, notes and documents, files deadlines, answers questions and writes me a brief twice a day. It runs on akvcloud, a headless Linux server at home with its own GPU, where local models handle anything private.",
    built: [
      "Connectors for mail, calendar, reminders, notes and documents, with facts kept alongside their source",
      "Local models on my own GPU for extraction and triage; material under NDA never leaves the server",
      "An approval gate: anything that leaves my own data, like sending mail, waits for a yes",
      "A dashboard for the server, its apps, storage and the assistant, behind passkeys and a second access check",
    ],
    res: ["In daily use", "akvcloud also hosts this site"],
    stack: ["Python", "Swift", "SvelteKit", "SQLite", "Docker", "Ollama"],
    note: "Private by design: no code or screenshots, since it holds personal data.",
    links: [],
    priv: "Private: it holds personal data.",
  },
  {
    slug: "jpghdr",
    t: "JPG-HDR",
    r: "Exports ISO 21496-1 gain-map JPEGs from Lightroom, written from the published standard.",
    m: "Lightroom plug-in · native encoder",
    motif: "jpghdr",
    role: "Sole author · shipped",
    sum: "Exports ISO 21496-1 gain-map JPEGs from Lightroom Classic, written from the published standard, so HDR photos keep their highlights on screens that can show them.",
    built: [
      "A Lightroom plug-in",
      "A native encoder that tone maps a 16-bit TIFF to an SDR base, derives the gain map and writes both into one file",
    ],
    res: ["Release v2.2.0", "Related: MakeLive (a fork, with a new Mac app) and an HEIC plug-in (a merge of upstream work)"],
    stack: ["Lightroom Classic", "Native encoder", "ISO 21496-1"],
    links: [
      ["Code", "https://github.com/akvaithi/JPG-HDR"],
      ["MakeLive", "https://github.com/akvaithi/makelive"],
      ["HEIC plug-in (archived)", "https://github.com/akvaithi/HEIC_HDR_GainMap"],
      ["Video: HDR photos on Instagram", "https://www.youtube.com/watch?v=STnIdBxMXXg"],
    ],
    photos: [{ ...shot("jpghdr", 1, "Two figures at the water's edge at sunset, one of Arun's HDR photographs", "An HDR photograph"), hdr: "/images/2025/Landscapes/Landscapes - 7 of 48.avif" }],
  },
];

/* Data sheets: the facts already on each sheet, set out as a spec table. None for the graphite
   research, the simulation or the lunar battery, which stay descriptions without data. */
export const DS: Record<string, { no: string; rows: [string, string, string][] }> = {
  xrd: {
    no: "DS-P02 · Rev C",
    rows: [
      ["Input", "XRD scans from the lab instruments", ""],
      ["Method", "NETL degree-of-graphitization method", ""],
      ["Output", "Degree of graphitization, with uncertainty bounds, a crystallinity index and a quality flag", ""],
      ["Agreement", "Median gap of 0.8% DG to expert hand fits; never above 100%", "AIChE 2026 poster"],
      ["Consistency", "Python and Swift versions give identical numbers", "Parity tests"],
      ["Runs on", "Batch CLI, web app in Docker, native macOS (Swift), native Windows (C#)", "One engine, four front-ends"],
      ["Status", "Adopted by the lab as its source of values", "In lab use"],
      ["Role", "Sole author", ""],
    ],
  },
  rov: {
    no: "DS-P05 · Rev C",
    rows: [
      ["Vehicle", "8 thrusters, fully 6-DoF vectored", ""],
      ["My scope", "Guidance, navigation and control, GNC subteam lead", ""],
      ["Control", "Bench-tuned PID attitude loop", "Validated in simulation"],
      ["Station keeping", "Camera-based, no DVL; within about 1 cm against currents up to 0.5 m/s", "In SITL"],
      ["Simulation", "ArduSub SITL running the real firmware", ""],
      ["Platform", "ArduSub, BlueOS, MAVLink, Raspberry Pi 5", ""],
      ["Team", "Team Oceanus, MATE ROV", ""],
    ],
  },
  photogrammetry: {
    no: "DS-P06 · Rev C",
    rows: [
      ["Input", "Live ROV video, up to 4K", ""],
      ["Capture", "Frames that pass sharpness, novelty and framing checks, up to 12 MP", ""],
      ["Reconstruction", "Apple Object Capture on a Mac; RealityScan or Meshroom on Windows and Linux", "Chosen per platform"],
      ["Output", "A textured 3D mesh", ""],
      ["Release", "v0.3.0: prebuilt macOS app, Windows installer", ""],
      ["Role", "Sole author", ""],
    ],
  },
  researchfinder: {
    no: "DS-P07 · Rev C",
    rows: [
      ["Coverage", "9,088 faculty across 9 universities", "Indexed"],
      ["Users", "3,000+", ""],
      ["Matching", "By research interest; resumes read with Refraction AI's evidence engine", ""],
      ["Profiles", "Publications, NSF grants, Google Scholar links", ""],
      ["Output", "A personal outreach email, drafted in one click", ""],
      ["Stack", "FastAPI, SQLAlchemy, React", ""],
      ["Role", "Co-founder", ""],
    ],
  },
  refraction: {
    no: "DS-P08 · Rev B",
    rows: [
      ["For", "Small teams hiring interns and juniors", "Startups, labs, student groups"],
      ["Engine", "Rules plus a map of 230 skills; no AI model at runtime", "Deterministic"],
      ["Cost", "About 10 ms of CPU per resume", ""],
      ["Output", "Quoted resume lines for each requirement, and questions where a resume is silent", ""],
      ["Decisions", "Never scores, ranks or rejects; a person decides", ""],
      ["Role", "Co-founder", ""],
    ],
  },
  halo: {
    no: "DS-P09 · Rev A",
    rows: [
      ["Hazard", "Struck-by incidents around heavy mobile equipment", ""],
      ["Sensing", "Edge-AI cameras and UWB tags in hard hats", ""],
      ["Logic", "Two-out-of-two voting, SIL-rated, to ISO 13849-1", "Proposed"],
      ["Interface", "The equipment's existing E-stop over SAE J1939", "No fleet modification"],
      ["Sites", "Upstream (mobile) and downstream (fixed), hazardous locations", ""],
      ["Result", "3rd place overall, Aggies Invent", "Team lead"],
    ],
  },
  modustep: {
    no: "DS-P10 · Rev A",
    rows: [
      ["Problem", "Falls and louver damage during air-cooled exchanger maintenance", ""],
      ["Structure", "Rolling aluminum platform on flanged wheels, on the existing frame beams", ""],
      ["Load case", "A 300 lb operator, 2x minimum factor of safety", ""],
      ["Primary beam", "Yield safety factor of 12.5", "Structural check"],
      ["Standard", "OSHA walking-working surfaces", ""],
      ["Result", "2nd place overall, SEC Ignite", "Co-designed"],
    ],
  },
  chemdata: {
    no: "DS-P11 · Rev A",
    rows: [
      ["Returns", "Value, units, source, citation and status for every property", ""],
      ["When it cannot", "\"No data\" with a reason, never a guess", ""],
      ["Sources", "CoolProp reference equations of state, thermo correlations, NIST ThermoML mixtures", ""],
      ["Benchmark", "194 locked questions, pre-registered analysis", "Paper in draft"],
      ["Runs with", "Claude or a local model; fully offline if needed", ""],
      ["Role", "Sole author", ""],
    ],
  },
  jpghdr: {
    no: "DS-P13 · Rev B",
    rows: [
      ["Standard", "ISO 21496-1 gain-map JPEG", "Written from the published standard"],
      ["Host", "Lightroom Classic plug-in", ""],
      ["Pipeline", "A 16-bit TIFF tone-mapped to an SDR base, with a derived gain map, in one file", ""],
      ["Release", "v2.2.0", ""],
      ["Role", "Sole author", ""],
    ],
  },
};

export type Experience = {
  slug: string;
  t: string;
  where: string;
  when: string;
  motif: Motif;
  role: string;
  sum: string;
  built: string[];
  res: string[];
  stack: string[];
  note?: string;
  links: Link[];
  priv?: string;
  photos?: SheetPhoto[];
};

export const EXPERIENCE: Experience[] = [
  {
    slug: "resollant",
    t: "Process engineer co-op, incoming",
    where: "Resollant",
    when: "Spring 2027",
    motif: "lattice",
    role: "Process Engineer, co-op",
    sum: "Joining Resollant, a Texas startup turning natural gas into hydrogen and solid carbon, as a full-time process engineer on its reactor test program from January to May 2027.",
    built: ["Starts January 2027", "Test engineering for the company's reactor test program"],
    res: ["Offer accepted"],
    stack: ["Process engineering", "Testing"],
    links: [],
  },
  {
    slug: "pepsico",
    t: "R&D intern, incoming",
    where: "PepsiCo",
    when: "Summer 2027",
    motif: "bars",
    role: "R&D Summer Intern",
    sum: "Joining PepsiCo's R&D internship program in Plano, Texas, for summer 2027.",
    built: ["Starts summer 2027"],
    res: ["Offer accepted"],
    stack: ["R&D"],
    links: [],
  },
  {
    slug: "greenlab",
    t: "Undergraduate researcher, Green Lab",
    where: "Texas A&M",
    when: "2026 to now",
    motif: "graphite",
    role: "Chemical engineering research",
    sum: "Research on making battery-grade graphite from petroleum coke, a refinery byproduct, as part of an ARPA-E project with NETL and Oxbow Carbon.",
    built: [
      "Bench work on the graphitization process, from milling to acid washing",
      "X-ray diffraction on my own samples (RPD-Research certified, trained on the XRD facility)",
      "The XRD analysis tool the lab now uses for its graphitization values",
      "A poster on automated XRD, presented at AIChE 2026",
    ],
    res: ["AIChE 2026 Undergraduate Student Poster Competition, 1st place"],
    stack: ["XRD", "Tube furnace", "Python"],
    note: "Only the figures on the published poster appear here; the rest waits for the group's patent process.",
    links: [["Poster (PDF)", POSTER_PDF], PAPER],
    photos: [
      shot("greenlab", 1, "Arun at poster board 465 at the AIChE 2026 Annual Student Conference in Minneapolis", "At the poster, AIChE 2026"),
      shot("greenlab", 2, POSTER_ALT, "AIChE 2026 poster, 1st place", POSTER_PDF),
      shot("greenlab", 3, "Arun beside the AIChE Minneapolis 2026 sign", "AIChE 2026, Minneapolis"),
    ],
  },
  {
    slug: "oceanus",
    t: "Engineering lead, GNC subteam",
    where: "Team Oceanus, MATE ROV",
    when: "2025 to now",
    motif: "rov",
    role: "Guidance, navigation and control",
    sum: "I lead a 3-person subteam that owns the control software, the simulation and photogrammetry for the team's 8-thruster, 6-DoF vectored underwater vehicle.",
    built: [
      "Control software for the vehicle",
      "The ArduSub SITL simulation the team tests against",
      "Photogrammetry from the live camera feed",
    ],
    res: ["Control validated in simulation, ahead of water testing"],
    stack: ["ArduSub", "BlueOS", "MAVLink", "Raspberry Pi 5"],
    note: "Team repo; my part is the GNC subteam scope.",
    links: [["Team repo", "https://github.com/ThinkTank-TAMU/TAMU-Oceanus"]],
    photos: [
      shot("oceanus", 1, "Team Oceanus on the stairs of the Plank Atrium on prototype day, October 2025", "The team, prototype day"),
      shot("oceanus", 2, "The team's ROV frame on a workbench", "The vehicle"),
      shot("oceanus", 3, "Plot of vision station keeping in simulation, holding well inside the task limit", "Station keeping, in SITL"),
      shot("oceanus", 4, "Close-up of a thruster in the frame", "A vectored thruster"),
    ],
  },
  {
    slug: "texe",
    t: "Fellow, TEX-E at Greentown Labs",
    where: "Houston",
    when: "2025 to 2026",
    motif: "curves",
    role: "Fellow and Ecosystem Builders Committee co-lead",
    sum: "A year with the Texas Exchange for Energy and Climate Entrepreneurship, evaluating early-stage climate technologies and running events across four partner universities.",
    built: [
      "Assessed early-stage carbon capture, hydrogen and low-carbon fuel technologies for process feasibility and scalability",
      "Co-led the Ecosystem Builders Committee across four partner universities",
      "Wrote the Instagram content strategy, including live coverage from CERAWeek, and grew the account past 400 followers",
    ],
    res: ["Presented assessments to fellows and industry practitioners"],
    stack: ["Carbon capture", "Hydrogen", "Low-carbon fuels"],
    links: [],
    photos: [
      shot("texe", 1, "Arun at CERAWeek", "CERAWeek"),
      shot("texe", 2, "TEX-E fellows at a program event", "A TEX-E event"),
      shot("texe", 3, "TEX-E fellows in front of the Texas A&M logo", "TEX-E at Texas A&M"),
    ],
  },
  {
    slug: "aggiesintech",
    t: "Aggies in Tech cohort",
    where: "Mays Business School",
    when: "2024 to now",
    motif: "dots",
    role: "Cohort member, one of 40",
    sum: "A 40-student cohort at Texas A&M's Mays Business School on technology commercialization, venture capital and corporate strategy.",
    built: [
      "Selected as one of 40 students; working toward the Business & Technology Certificate",
      "Spring 2026 Bay Area trip to LinkedIn, Google, Meta, Perplexity, Roku, Visa and the Computer History Museum",
    ],
    res: ["Aggies in Tech West Coast Scholarship, which funded the trip"],
    stack: ["Venture capital", "Technology commercialization", "Strategy"],
    links: [],
  },
  {
    slug: "studio",
    t: "Photographer, @akvaithi",
    where: "Houston and College Station",
    when: "Since 2020",
    motif: "gain",
    role: "Owner and photographer",
    sum: "Weddings, engagements, senior and graduation portraits, and brand work, since December 2020.",
    built: [
      "80+ client shoots, from booking through post-production",
      "Cloud 9 run photos, free for the runners to view and download",
      "My own HDR export tools for Lightroom",
    ],
    res: ["80+ client shoots"],
    stack: ["Lightroom Classic", "ISO 21496-1 gain maps"],
    links: [
      ["Instagram", "https://www.instagram.com/akvaithi.hdr/"],
      ["Cloud 9", "/creative/cloud9"],
    ],
    photos: [{ ...shot("studio", 1, "A woman looks out over a lake at sunset, one of Arun's portraits", "A portrait"), hdr: "/images/2025/Portraits/Portraits - 24 of 25.avif" }],
  },
  {
    slug: "media",
    t: "YouTube creator",
    where: "YouTube",
    when: "Since 2020",
    motif: "dots",
    role: "Creator",
    sum: "Tutorials on Macs, Android, HDR photography and self-hosting.",
    built: ["Tutorial videos on YouTube"],
    res: ["2,500+ subscribers", "1.2M+ views"],
    stack: ["Video", "Lightroom", "Linux"],
    links: [["Channel", "https://www.youtube.com/@akvaithi"]],
  },
];

/* The resume sheet. Mirrors the master resume, minus anything under NDA. */
export const CV: [string, [string, string, string][]][] = [
  ["Education", [["Texas A&M University", "B.S. Chemical Engineering · 3.92 GPA · Brown Engineering Honors · Class of 2028", "College Station, TX"]]],
  [
    "Experience",
    [
      ["Resollant, Process Engineer co-op", "Incoming; reactor test program", "Spring 2027"],
      ["PepsiCo, R&D Summer Intern", "Incoming", "Summer 2027"],
      ["Undergraduate researcher, Green Lab", "Battery-grade graphite from petroleum coke, on an ARPA-E project with NETL and Oxbow Carbon", "2026 to now"],
      ["Co-founder, STEM Research Finder", "9,088 faculty across 9 universities, 3,000+ users", "2026 to now"],
      ["Engineering lead, GNC subteam, Team Oceanus", "Control software and simulation for a 6-DoF ROV", "2025 to now"],
      ["Fellow, TEX-E at Greentown Labs", "Climate-tech assessment; committee co-lead across four universities", "2025 to 2026"],
      ["Aggies in Tech, Mays Business School", "One of 40 in the cohort; Business & Technology Certificate in progress", "2024 to now"],
    ],
  ],
  [
    "Projects",
    [
      ["XRD Degree-of-Graphitization Analyzer", "One engine, four front-ends; adopted by the lab. AIChE 2026 poster, 1st place", "Python · Swift · C#"],
      ["Refraction AI", "Co-founder; a deterministic applicant tracker for small teams", "Python · FastAPI"],
      ["Lunar Regolith Battery", "NASA ORBIT Challenge 2026 to 2027: a solid-oxide iron-oxygen battery for the lunar night", "Team member"],
      ["Team Oceanus GNC", "Camera-based station keeping and a 6-DoF ArduSub simulation", "GNC lead"],
      ["Operation Halo", "Aggies Invent with ExxonMobil, 3rd place, team lead", "Design proposal"],
      ["ModuStep", "SEC Ignite with Chart Industries, 2nd place, co-designed", "Design proposal"],
    ],
  ],
  [
    "Honors",
    [
      ["AIChE 2026", "Undergraduate Student Poster Competition, 1st place", "Nov 2026"],
      ["Scholarships", "Phi Kappa Phi Gathright/Dean's Excellence Award, Chevron USA Chemical Engineering Scholarship, Lechner Scholar, $20K+ in scholarships", ""],
      ["Societies", "Omega Chi Epsilon, Dean's Honor Roll", ""],
      ["FRC World Championship", "Three consecutive seasons with Pearadox FRC 5414", "High school"],
    ],
  ],
  [
    "Tools",
    [
      ["Materials", "XRD, crystallite-size analysis, BET, particle size, tube furnace, ball milling", ""],
      ["Process", "Aspen HYSYS, HAZOP, LOPA, SIL assessment, mass and energy balances", ""],
      ["Software", "Python, NumPy, SciPy, Pandas, Swift, C#, TypeScript, OpenCV, Docker, Git, Linux, OriginLab, Fusion 360", ""],
    ],
  ],
];

export const STUDIO = {
  line: "Weddings, engagements, senior and grad portraits, and brand work. Houston and College Station, since December 2020.",
  shoots: "80+",
};

export const REELS = {
  subs: "2,500+",
  views: "1.2M+",
  line: "Tutorials on Macs, Android, HDR photography and self-hosting, since 2020.",
};

export type Video = { id: string; title: string; note?: string };
export const VIDEOS: Video[] = [
  { id: "STnIdBxMXXg", title: "How to Post HDR Photos to Instagram", note: "From my HDR work" },
  { id: "PTSJIFjiCyE", title: "CasaOS: a homelab and storage server for beginners", note: "Self-hosting" },
  { id: "qCMWeNndqtQ", title: "Windows Games on Mac", note: "Apple Silicon" },
  { id: "CdLvTaBCYyA", title: "AMD Laptop Hackintosh Guide", note: "NootedRed graphics" },
];

export type PhotoCat = "portrait" | "event" | "landscape";
/* [key, filter label, caption word], in the catalog's own categories (as on the earlier site) */
export const PHOTO_CATS: [PhotoCat, string, string][] = [
  ["portrait", "Portraits", "Portrait"],
  ["event", "Events", "Event"],
  ["landscape", "Landscapes", "Landscape"],
];
const CAT_OF: Record<CatalogRow[1], PhotoCat> = { Portraits: "portrait", Events: "event", Landscapes: "landscape" };

/* full is the SDR WebP; hdr is the gain-map AVIF beside it, which is what the viewer and the featured
   prints show (as a plain <img src>, never inside <picture>: Chromium then drops the HDR layer). */
export type Photo = { id: string; cat: PhotoCat; year: string; title: string; thumb: string; thumbS: string; full: string; hdr: string; alt: string; tone: string };

/* Hand-picked, with written alt text. The first twelve are the prints (in this order); the
   rest of the curated set just keeps its alt text. Everything else in the catalog follows. */
const CURATED: [stem: string, alt: string][] = [
  ["2025/Landscapes/Landscapes - 32 of 48", "Peyto Lake, turquoise below the mountains of the Canadian Rockies"],
  ["2025/Portraits/Portraits - 7 of 25", "A woman at the shoreline, hair blown sideways by the wind, in warm evening light"],
  ["2024/Portraits/Portraits - 12 of 13", "A man in glasses under a starry night sky"],
  ["2025/Portraits/Portraits - 19 of 25", "Three friends lean in around a glowing lamp at night"],
  ["2025/Events/Grad Photos/Grad Photos - 3 of 6", "A Texas A&M graduate in a maroon stole beside a woman, between stone columns"],
  ["2023/Events/Product/Product - 6 of 12", "Silver diya lamps arranged on a green backdrop"],
  ["2024/Events/Prom/Prom - 10 of 16", "A prom couple in golden-hour light under oak trees"],
  ["2024/Events/Graduation/Graduation - 6 of 10", "A graduate in a blue gown and gold stole, smiling, on a lawn"],
  ["2025/Portraits/Portraits - 16 of 25", "A woman posing in a magenta-lit tunnel"],
  ["2024/Portraits/Portraits - 6 of 13", "Two friends sit by the tracks as a lit freight train streaks past at night"],
  ["2023/Events/Product/Product - 4 of 12", "Hand-painted tote bags laid out on a green backdrop"],
  ["2025/Events/Grad Photos/Grad Photos - 5 of 6", "A graduate runs across the lawn with a small dog, in front of a columned building"],
  ["2025/Portraits/Portraits - 3 of 25", "A woman on a bridge in front of the Austin skyline"],
  ["2025/Portraits/Portraits - 10 of 25", "A smiling woman leans on a wooden rail against a sunset sky"],
  ["2025/Portraits/Portraits - 21 of 25", "A man in a green jacket among hanging coloured lights"],
  ["2025/Portraits/Portraits - 22 of 25", "A woman on a balcony at sunset above a lake"],
  ["2025/Portraits/Portraits - 24 of 25", "A woman looks out over a lake at sunset"],
  ["2025/Portraits/Portraits - 9 of 25", "Two friends on an overlook, one arm raised toward the sun"],
  ["2025/Portraits/Portraits - 18 of 25", "A man seated in a room washed in blue light"],
  ["2024/Portraits/Portraits - 13 of 13", "A woman smiling in a red scarf at dusk"],
  ["2024/Portraits/Portraits - 3 of 13", "A man on a balcony beneath a neon motel sign"],
  ["2024/Portraits/Portraits - 4 of 13", "A man sits on a brick plaza under palm trees at night"],
  ["2026/Portraits/Portraits - 4 of 4", "A professional headshot of a woman in a cream blazer"],
  ["2026/Portraits/Portraits - 3 of 4", "A student shows her Aggie ring by a pond on campus"],
  ["2024/Events/Prom/Prom - 3 of 16", "Two friends in suits, smiling, in afternoon light"],
  ["2024/Events/Prom/Prom - 2 of 16", "A prom group lined up on the grass under oak trees"],
  ["2024/Events/Graduation/Graduation - 10 of 10", "A group of graduates in blue gowns in front of a terraced garden"],
  ["2023/Events/Product/Product - 1 of 12", "A yellow and green ceremonial backdrop with brass lamps"],
  ["2023/Events/Product/Product - 12 of 12", "A decorated altar table with flower garlands"],
  ["2025/Landscapes/Landscapes - 29 of 48", "A waterfall pouring through a dark forest gorge"],
  ["2025/Landscapes/Landscapes - 22 of 48", "A lake under clouds, with a lodge below the mountains"],
  ["2025/Landscapes/Landscapes - 3 of 48", "A city skyline reflected in still water at night"],
  ["2025/Landscapes/Landscapes - 48 of 48", "The New York skyline at night from above"],
  ["2025/Landscapes/Landscapes - 7 of 48", "Two figures at the water's edge at sunset"],
  ["2025/Landscapes/Landscapes - 27 of 48", "A mountain lake under heavy cloud"],
  ["2025/Events/Grad Photos/Grad Photos - 6 of 6", "A graduate in a maroon stole on the steps of a stone building"],
];
export const PRINT_COUNT = 12;

const ALT = new Map(CURATED);
const ROW = new Map(CATALOG.map((r) => [r[0], r] as const));
const ORDER = [
  ...CURATED.slice(0, PRINT_COUNT).map(([stem]) => ROW.get(stem)!),
  ...CATALOG.filter((r) => !CURATED.slice(0, PRINT_COUNT).some(([stem]) => stem === r[0])).sort((a, b) => Number(b[2]) - Number(a[2])),
];

/* every photo: the prints first, then the catalog, newest year first */
export const PHOTOS: Photo[] = ORDER.map(([stem, category, year, tone], i) => {
  const cat = CAT_OF[category];
  const word = PHOTO_CATS.find((c) => c[0] === cat)![2];
  return {
    id: String(i + 1).padStart(2, "0"),
    cat,
    year,
    title: `${word} · ${year}`,
    thumb: `/thumbs/${stem}.960.webp`,
    thumbS: `/thumbs/${stem}.480.webp`,
    full: `/images/${stem}.webp`,
    hdr: `/images/${stem}.avif`,
    alt: ALT.get(stem) ?? `${word}, ${year}`,
    tone,
  };
});
export const PHOTO_YEARS = [...new Set(PHOTOS.map((p) => p.year))].sort((a, b) => Number(b) - Number(a));

/* The gallery features five prints: Peyto Lake leads, and the iris opens onto it. */
export const FEATURED = [0, 1, 3, 4, 5];

export const NAV = [
  { id: "top", label: "Top", d: "∞" },
  { id: "eng", label: "Engineering", d: "10" },
  { id: "exp", label: "Experience", d: "5" },
  { id: "photo", label: "Photography", d: "3" },
  { id: "video", label: "Video", d: "2" },
  { id: "sign", label: "Contact", d: "1 m" },
];
