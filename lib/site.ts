/* ------------------------------------------------------------------
   ALL WEBSITE TEXT, CONTACT DETAILS AND VIDEO FILE NAMES LIVE HERE.
   Change something in this file and the website changes everywhere.
------------------------------------------------------------------- */

export const site = {
  name: "ODIRA LABS",
  legalName: "ODIRA Labs Pvt Ltd",
  fullForm: "Odisha Industry Reliability and Automation",
  tagline: "Connecting machines with intelligence",
  url: "https://odiralabs.com",
  email: "info@odiralabs.com",
  phoneDisplay: "+91 73258 27077",
  phoneHref: "+917325827077",
  whatsapp: "917325827077", // country code + number, no plus sign
  address: "228, 2nd Floor, DLF Cyber City, Bhubaneswar, Odisha 751031",
};

/* ------------------------------------------------------------------
   MOVING BACKGROUNDS (GIF OR VIDEO)
   Put your files inside the folder  public/videos
   and keep the same file names as below (or change the names here).
   A name ending in .gif shows a GIF. A name ending in .mp4 plays a video.
   If a file is missing, the section shows a dark blue backdrop.
------------------------------------------------------------------- */
export const videos = {
  home: "/videos/home.gif",
  drone: "/videos/drone.gif",
  erp: "/videos/erp.gif",
  iot: "/videos/iot.gif",
  safety: "/videos/safety.gif",
  industries: "/videos/industries.gif",
  about: "/videos/about.gif",
  contact: "/videos/contact.gif",
};

export type SolutionId = "drone" | "erp" | "iot" | "safety";

export type Solution = {
  id: SolutionId;
  no: string;
  title: string;
  meta: string;
  short: string;
  headline: string;
  intro: string;
  cta: string;
  items: { title: string; text: string }[];
  steps: string[];
  note: string;
};

export const solutions: Solution[] = [
  {
    id: "drone",
    no: "01",
    title: "Drone & Aerial Intelligence",
    meta: "6 services",
    short: "Survey, measure, inspect and monitor from the air.",
    headline: "Turn aerial data into operational intelligence.",
    intro:
      "A drone flight is only useful when it ends in a number your team can act on. We take the survey all the way to a stock figure, a map or an inspection record.",
    cta: "Request a Drone Survey",
    items: [
      {
        title: "Mineral & coal stockpile measurement",
        text: "Drone surveys become 3D volume estimates, stock reconciliation and inventory reports.",
      },
      {
        title: "Mine surveying & 3D mapping",
        text: "Terrain maps, excavation progress and site geometry you can view and measure.",
      },
      {
        title: "Coal heap thermal monitoring",
        text: "Thermal imagery points out surface temperature anomalies for your team to investigate.",
      },
      {
        title: "Industrial infrastructure inspection",
        text: "Visual and thermal inspection records of chimneys, conveyors and other industrial assets.",
      },
      {
        title: "Autonomous mine surveillance",
        text: "Scheduled aerial monitoring and incident reporting, subject to approvals and partner capability.",
      },
      {
        title: "LiDAR surveying",
        text: "Point-cloud based mapping of terrain and infrastructure.",
      },
    ],
    steps: [
      "Capture survey data",
      "Process map and volume",
      "Compare with ERP stock",
      "Flag difference for review",
    ],
    note: "Figures shown are examples. Stock tonnage needs bulk density and proper survey controls. Thermal imaging reads surface temperature only.",
  },
  {
    id: "erp",
    no: "02",
    title: "AI-Powered Mining ERP",
    meta: "5 capabilities",
    short: "Centralised operational control for the whole site.",
    headline: "One platform. Complete operational visibility.",
    intro:
      "Every department works in the same system, so an update from the pit reaches the people who need it. Each role sees its own work, and the director sees the whole site.",
    cta: "Book an ERP Demo",
    items: [
      {
        title: "Department-wise automation",
        text: "Role-specific workflows with clear task ownership across departments.",
      },
      {
        title: "Production & profitability dashboard",
        text: "Production, cost and performance indicators in one view for leadership.",
      },
      {
        title: "Inventory, maintenance & dispatch",
        text: "Material, asset and dispatch records connected in common workflows.",
      },
      {
        title: "WhatsApp-based reporting",
        text: "Reports, notifications and approvals on WhatsApp, where supported.",
      },
      {
        title: "Director's centralised control panel",
        text: "Site-level KPIs, exceptions and management decisions in one place.",
      },
    ],
    steps: [
      "Operator submits update",
      "Department reviews",
      "ERP records status",
      "Director sees KPI",
    ],
    note: "Screens and figures shown here are illustrative. Book a demo to see the actual ERP.",
  },
  {
    id: "iot",
    no: "03",
    title: "Industrial IoT & Predictive Maintenance",
    meta: "5 capabilities",
    short: "Reliability and early warnings for critical machines.",
    headline: "From machine condition to timely action.",
    intro:
      "A sensor reading alone does not fix a machine. We connect the reading to an alert, the alert to a work order, and the work order to a closed job that management can see.",
    cta: "Discuss a Reliability Pilot",
    items: [
      {
        title: "Motor and bearing health monitoring",
        text: "Machine condition signals are collected and deviations are shown, where supported.",
      },
      {
        title: "Crusher vibration analysis",
        text: "Abnormal vibration trends with inspection recommendations.",
      },
      {
        title: "Temperature and energy monitoring",
        text: "Readings, thresholds and trends for the assets that matter.",
      },
      {
        title: "Early breakdown warnings",
        text: "Alerts and actions when condition patterns or thresholds indicate risk.",
      },
      {
        title: "Integration with existing machinery",
        text: "Compatible existing equipment connects to the software workflow.",
      },
    ],
    steps: [
      "Machine signal changes",
      "Alert reaches engineer",
      "Inspection and work order",
      "Status and closure tracked",
    ],
    note: "Readings shown are simulated. Predictive capabilities are under development. We do not promise guaranteed failure prediction or savings.",
  },
  {
    id: "safety",
    no: "04",
    title: "AI Vision & Intelligent Safety",
    meta: "5 capabilities",
    short: "Automated visual monitoring that supports safety teams.",
    headline: "See risks earlier. Respond faster.",
    intro:
      "Cameras already watch the site. Analytics help the safety team notice a possible event sooner, check it, and keep a record of what was done.",
    cta: "Request a Safety Demo",
    items: [
      {
        title: "Helmet and PPE detection",
        text: "Flags possible missing protective equipment for review.",
      },
      {
        title: "Restricted-zone entry detection",
        text: "Alerts on entry into a configured exclusion zone.",
      },
      {
        title: "Worker-equipment proximity alerts",
        text: "Flags possible unsafe proximity events, subject to system validation.",
      },
      {
        title: "Fire and smoke detection",
        text: "Visual anomaly notifications for human verification.",
      },
      {
        title: "Conveyor belt monitoring",
        text: "Camera-based observation of belt condition and abnormal events.",
      },
    ],
    steps: [
      "Camera captures scene",
      "AI flags possible event",
      "Safety team verifies",
      "Action and report logged",
    ],
    note: "Analytics assist safety teams. They do not replace mandated safety systems or human supervision.",
  },
];

export const industries = [
  {
    title: "Mining",
    text: "Survey, stock, dispatch and site safety brought into one operational view.",
  },
  {
    title: "Crushing & screening",
    text: "Condition monitoring for crushers, screens, motors and conveyors that carry production.",
  },
  {
    title: "Coal washeries",
    text: "Stockpile measurement, heap thermal checks and plant maintenance workflows.",
  },
  {
    title: "Mineral beneficiation",
    text: "Process equipment health and material records connected to the ERP.",
  },
  {
    title: "Steel",
    text: "Asset inspection, maintenance coordination and camera-based safety support.",
  },
  {
    title: "Power",
    text: "Coal yard stock accuracy, infrastructure inspection and equipment reliability.",
  },
];

export const audiences = [
  {
    who: "Mine owners, directors and MDO leadership",
    what: "Cost, accountability and visibility.",
  },
  {
    who: "Plant, maintenance and operations heads",
    what: "Reliability, productivity and a practical workflow.",
  },
  {
    who: "Safety and commercial teams",
    what: "Risk monitoring, stock accuracy and traceable reporting.",
  },
];

export const approach = [
  {
    title: "Start with a site assessment",
    text: "We look at the machines that matter most to production, the people responsible for them and the records the site already keeps.",
  },
  {
    title: "Agree what will be checked",
    text: "Before anything goes live, we agree with the plant team how the results will be validated.",
  },
  {
    title: "Pilot on critical assets",
    text: "We begin with a small, clear scope so the workflow can be proven on real work.",
  },
  {
    title: "Extend across the site",
    text: "Once the team trusts the workflow, we connect more assets, departments and data.",
  },
];

export const nav = [
  { id: "home", label: "Home" },
  { id: "solutions", label: "Solutions" },
  { id: "workflow", label: "Workflow" },
  { id: "industries", label: "Industries" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export const streams = [
  { k: "Aerial", v: "Drone surveys and inspection" },
  { k: "Operational", v: "ERP entries from every department" },
  { k: "Machine", v: "Sensors on critical equipment" },
  { k: "Visual", v: "Camera analytics for safety" },
];

/* ------------------------------------------------------------------
   HOME PAGE TEXT
   Everything written on the home page lives in this block only.
   Changing it does NOT change the Solutions, Industries, Workflow
   or About pages. Those pages use the lists above.
------------------------------------------------------------------- */
export const home = {
  hero: {
    titleStart: "Engineering the future of",
    titleMark: "intelligent industries",
    lede: "Connect aerial, operational, machine and visual data to improve reliability, safety and productivity.",
    stats: ["divisions in one portfolio", "services and capabilities", "heavy industries served"],
  },

  solutions: {
    kicker: "What we do",
    title: "One partner for four jobs on your site.",
    lede: "Open any card to see the full list of services.",
    // One short line and three points for each card
    cards: {
      drone: {
        short: "Know your stock and your site without walking every heap.",
        points: ["Stockpile volume from a drone flight", "3D maps of pit and dumps", "Heat checks on coal heaps"],
      },
      erp: {
        short: "Every department on one screen, from pit to dispatch.",
        points: ["One system for all departments", "Daily production and cost view", "Reports and approvals on WhatsApp"],
      },
      iot: {
        short: "Watch the health of the machines that carry production.",
        points: ["Sensors on crushers, motors and conveyors", "Vibration, temperature and energy trends", "Early alerts to the maintenance team"],
      },
      safety: {
        short: "Site cameras that help the safety team notice sooner.",
        points: ["Helmet and PPE checks", "Restricted-zone alerts", "Fire and smoke alerts for review"],
      },
    } satisfies Record<SolutionId, { short: string; points: string[] }>,
  },

  workflow: {
    kicker: "How it works",
    title: "From site data to a tracked action.",
    lede: "Choose a division to see its four steps.",
    note: "An illustration of the workflow. It does not show data from a real site.",
    // One heading and four steps for each division
    flows: {
      drone: {
        headline: "From a drone flight to a stock figure.",
        steps: ["Fly the site", "Build map and volume", "Match with ERP stock", "Review the gap"],
      },
      erp: {
        headline: "From a site entry to the director's screen.",
        steps: ["Site team enters data", "Department checks it", "System updates the record", "Director sees the number"],
      },
      iot: {
        headline: "From a machine signal to a closed job.",
        steps: ["Sensor reads the machine", "Engineer gets the alert", "Work order is raised", "Job is closed and logged"],
      },
      safety: {
        headline: "From a camera frame to a logged action.",
        steps: ["Camera sees the scene", "AI flags a possible event", "Safety team confirms", "Action goes on record"],
      },
    } satisfies Record<SolutionId, { headline: string; steps: string[] }>,
  },

  industries: {
    kicker: "Where we work",
    title: "Six industries. One way of working.",
    link: "What we do in each",
    list: [
      { title: "Mining", text: "From pit survey to dispatch record." },
      { title: "Crushing & screening", text: "Keep crushers and screens under watch." },
      { title: "Coal washeries", text: "Measure the heaps. Check them for heat." },
      { title: "Mineral beneficiation", text: "Plant health and material records together." },
      { title: "Steel", text: "Inspect assets. Support the safety team." },
      { title: "Power", text: "A coal yard figure you can check." },
    ],
  },

  approach: {
    kicker: "Our approach",
    title: "An industrial technology partner, not a hardware seller.",
    pills: ["Reliability", "Seamless workflows", "Effortless digitalisation"],
    link: "About ODIRA LABS",
    audienceKicker: "Who it helps",
    audiences: [
      { who: "Owners and directors", what: "The whole site in one view." },
      { who: "Plant and maintenance heads", what: "Earlier notice on critical machines." },
      { who: "Safety and commercial teams", what: "Clear alerts and records you can trace." },
    ],
  },

  cta: {
    title: "Request a demonstration or a site assessment.",
    text: "Tell us about your site and the solution you are interested in. Our team will get back to you.",
  },
};
