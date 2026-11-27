// Service pages. The six enterprise services use the client's own wording
// for `intro`; the bullets and steps are drawn from that same text.

// The two server-room images the client sent (dc-aisle, dc-racks) are concept
// renders, not photographs, and are captioned as such. Set to false to use real
// data-centre photographs instead (dc-real-aisle, dc-real-racks).
export const USE_CLIENT_CONCEPT_IMAGES = false;

export const IMG = {
  gamingPc: "/img/gaming-pc.webp",
  servers: USE_CLIENT_CONCEPT_IMAGES ? "/img/dc-aisle.webp" : "/img/dc-real-racks.webp",
  gpus: "/gpus/asus-rog-astral-rtx5090.webp",
  gpuServer: USE_CLIENT_CONCEPT_IMAGES ? "/img/dc-racks.webp" : "/img/dc-real-aisle.webp",
  setup: "/img/setup.webp",
};

// The two things OviyaTech builds — shown large at the top of the site.
export const builds = ["gaming-pc-builds", "data-centre-builds"];

export const serviceList = [
  {
    slug: "gaming-pc-builds",
    icon: "zap",
    title: "Gaming & Workstation PC Builds",
    short: "Custom gaming PCs and creator workstations, specified and built around the latest GPUs.",
    tagline: "Custom systems built around the performance you actually need.",
    img: IMG.gamingPc,
    intro: [
      "OviyaTech builds custom gaming computers and professional workstations. We start from how you'll use the machine — the games, resolution and frame rates you want, or the creative, 3D and AI software you run — and specify a balanced system around it.",
      "Because we supply graphics cards from ASUS, GIGABYTE, PNY, MSI and Sapphire, we can match the right GPU to the right processor, memory, storage, power supply and cooling, then assemble, configure and test the finished system before handover.",
    ],
    included: [
      "Consultation on your games, software, resolution and budget",
      "Component selection — GPU, CPU, memory, storage, PSU and cooling",
      "Latest NVIDIA GeForce RTX, RTX PRO and AMD Radeon graphics",
      "Professional assembly and tidy cable management",
      "BIOS, driver and operating system set-up",
      "Testing before handover, with manufacturer warranties on parts",
    ],
    steps: [
      ["Tell us what you need", "Share the games or applications you run, the performance you want and your budget."],
      ["We specify the build", "We recommend a balanced, compatible parts list and confirm availability and lead times."],
      ["We build and configure", "Your system is assembled, cable-managed and set up with drivers and updates."],
      ["Test and handover", "We test the finished system and hand it over ready to use."],
    ],
    idealFor: ["Gamers and streamers", "Video editors and 3D artists", "AI and machine-learning developers", "Studios and offices needing several matching machines"],
    related: ["technology-procurement", "systems-integration", "data-centre-builds"],
  },
  {
    slug: "data-centre-builds",
    icon: "server",
    title: "Data Centre Builds",
    short: "Plan, deploy, upgrade and retire data centre and enterprise IT infrastructure.",
    tagline: "From empty racks to a documented, working environment.",
    img: IMG.servers,
    intro: [
      "OviyaTech helps businesses plan, deploy, upgrade and retire data centre and enterprise IT infrastructure. We manage the project, coordinate suppliers and installation teams, bring compute, storage and networking together, and document the environment for operational handover.",
      "When equipment is replaced, we assess what can be bought back or reused and agree a recycling route for the rest.",
    ],
    included: [
      "Project management for builds, expansions and refreshes",
      "Compute, GPU, storage and networking specification and procurement",
      "Structured copper and fibre cabling",
      "Systems integration, configuration and testing",
      "Migration and phased refresh planning",
      "IT buyback, reuse and recycling of replaced equipment",
    ],
    steps: [
      ["Scope", "We define the scope, schedule and responsibilities, and agree what must be complete before handover."],
      ["Procure", "We translate workload and site requirements into a bill of materials and align orders with the schedule."],
      ["Build & integrate", "We coordinate installation, cabling and configuration, and test against agreed requirements."],
      ["Handover", "We document the environment — cabling schedules, port maps and as-built records — for operations."],
    ],
    idealFor: ["New data centre builds and expansions", "AI and GPU server deployments", "Infrastructure refreshes and relocations", "Enterprise server and communications rooms"],
    related: ["data-centre-project-management", "systems-integration", "structured-cabling"],
  },
  {
    slug: "data-centre-project-management",
    icon: "clipboard",
    title: "Data Centre Project Management",
    short: "Scope, schedule and coordination for builds, expansions and refreshes.",
    tagline: "One accountable team coordinating every supplier, delivery and installation window.",
    img: IMG.servers,
    intro: [
      "We define the scope, schedule and responsibilities for builds, expansions and refreshes. We coordinate equipment deliveries, site access, rack readiness and installation windows, track risks and dependencies, and agree what must be complete before handover.",
    ],
    included: [
      "Scope, schedule and responsibilities defined up front",
      "Equipment delivery coordination",
      "Site access and rack readiness checks",
      "Installation window planning",
      "Risk and dependency tracking",
      "Agreed handover criteria",
    ],
    steps: [
      ["Define", "Agree scope, schedule and who is responsible for what."],
      ["Coordinate", "Line up deliveries, site access and rack readiness."],
      ["Track", "Monitor risks and dependencies throughout the project."],
      ["Hand over", "Confirm everything agreed is complete before handover."],
    ],
    idealFor: ["New builds", "Expansions", "Hardware refreshes", "Multi-supplier projects"],
    related: ["data-centre-builds", "systems-integration", "infrastructure-refresh-migration"],
  },
  {
    slug: "systems-integration",
    icon: "layers",
    title: "Systems Integration",
    short: "Servers, storage, networking and management platforms working as one.",
    tagline: "We make compute, storage and networking work together — and prove it with testing.",
    img: IMG.gpuServer,
    intro: [
      "We bring servers, storage, networking and management platforms together. We review hardware, firmware, driver and software compatibility, coordinate deployment and configuration, and test the environment against agreed requirements.",
      "We work with AMD EPYC and Instinct, NVIDIA data centre GPUs and Intel Xeon platforms, choosing based on the workload, existing systems, expansion plans, and the power, cooling and rack capacity available on site.",
    ],
    included: [
      "Hardware, firmware, driver and software compatibility review",
      "Server, storage and network deployment",
      "Management platform configuration",
      "GPU server and accelerator integration",
      "Testing against agreed requirements",
      "AMD, NVIDIA and Intel platforms",
    ],
    steps: [
      ["Review", "Check hardware, firmware, driver and software compatibility."],
      ["Deploy", "Coordinate deployment of servers, storage and networking."],
      ["Configure", "Configure platforms and management tools."],
      ["Test", "Test the environment against the requirements we agreed."],
    ],
    idealFor: ["GPU and AI servers", "Virtualisation clusters", "Storage deployments", "Mixed-vendor environments"],
    related: ["data-centre-builds", "technology-procurement", "structured-cabling"],
  },
  {
    slug: "structured-cabling",
    icon: "cable",
    title: "Structured Cabling",
    short: "Copper and fibre across racks, rows and communications rooms.",
    tagline: "Clean, labelled, tested connectivity — with the records to prove it.",
    img: IMG.servers,
    intro: [
      "We plan and install copper and fibre connectivity across racks, rows and communications rooms. We coordinate routes, patching, labelling and testing, then provide cabling schedules, port maps and as-built records as agreed.",
    ],
    included: [
      "Copper and fibre installation",
      "Route planning across racks and rows",
      "Patching and labelling",
      "Testing of installed links",
      "Cabling schedules and port maps",
      "As-built records",
    ],
    steps: [
      ["Plan", "Plan routes across racks, rows and communications rooms."],
      ["Install", "Install copper and fibre connectivity."],
      ["Patch & label", "Patch and label every connection."],
      ["Test & document", "Test, then provide schedules, port maps and as-built records."],
    ],
    idealFor: ["New racks and rows", "Communications rooms", "Data centre fit-outs", "Re-cabling projects"],
    related: ["data-centre-builds", "systems-integration", "data-centre-project-management"],
  },
  {
    slug: "it-buybacks-recycling",
    icon: "recycle",
    title: "IT Buybacks & Recycling",
    short: "Buyback, reuse and responsible recycling of surplus IT equipment.",
    tagline: "Recover value from surplus equipment, and retire the rest responsibly.",
    img: IMG.gpuServer,
    intro: [
      "We review surplus servers, networking equipment and other IT assets for potential buyback or reuse. We agree collection, handling and reporting requirements, including how data-bearing equipment will be sanitised or destroyed and what documentation the customer needs.",
    ],
    included: [
      "Review of surplus servers, networking and IT assets",
      "Buyback and reuse assessment",
      "Collection and handling",
      "Data sanitisation or destruction for data-bearing equipment",
      "Agreed reporting and documentation",
      "Recycling route for the remainder",
    ],
    steps: [
      ["Review", "Assess surplus equipment for buyback or reuse."],
      ["Agree", "Agree collection, handling and reporting requirements."],
      ["Sanitise", "Sanitise or destroy data-bearing equipment as agreed."],
      ["Document", "Provide the documentation you need."],
    ],
    idealFor: ["Hardware refreshes", "Office and site closures", "Data centre decommissioning", "Surplus GPU and server stock"],
    related: ["infrastructure-refresh-migration", "data-centre-builds", "technology-procurement"],
  },
  {
    slug: "infrastructure-refresh-migration",
    icon: "migrate",
    title: "Infrastructure Refresh & Migration",
    short: "Phased upgrades and relocations with planned cutovers and rollback.",
    tagline: "Upgrade or move your infrastructure without gambling on the cutover.",
    img: IMG.servers,
    intro: [
      "We map existing assets and dependencies, plan phased upgrades or relocations, and agree cutover windows, validation checks and rollback criteria. Once the replacement environment is accepted, we coordinate retirement of redundant equipment.",
    ],
    included: [
      "Asset and dependency mapping",
      "Phased upgrade or relocation plan",
      "Agreed cutover windows",
      "Validation checks",
      "Rollback criteria",
      "Retirement of redundant equipment",
    ],
    steps: [
      ["Map", "Map existing assets and dependencies."],
      ["Plan", "Plan phased upgrades or relocations."],
      ["Cut over", "Execute in agreed windows with validation checks and rollback criteria."],
      ["Retire", "Coordinate retirement of redundant equipment once accepted."],
    ],
    idealFor: ["Server and storage refreshes", "Data centre relocations", "Platform upgrades", "Consolidation projects"],
    related: ["it-buybacks-recycling", "data-centre-project-management", "systems-integration"],
  },
  {
    slug: "technology-procurement",
    icon: "package",
    title: "Technology Procurement",
    short: "Servers, GPUs, storage, networking and cabling — specified and sourced.",
    tagline: "The right hardware, in stock when your installation needs it.",
    img: IMG.gpus,
    intro: [
      "We translate workload and site requirements into a bill of materials covering servers, GPUs, storage, networking and cabling. We compare compatible configurations, availability and lead times, then align orders with the installation schedule.",
    ],
    included: [
      "Bill of materials from your workload and site requirements",
      "Servers, GPUs, storage, networking and cabling",
      "Comparison of compatible configurations",
      "Availability and lead-time checks",
      "Orders aligned with the installation schedule",
      "Graphics cards from ASUS, GIGABYTE, PNY, MSI and Sapphire",
    ],
    steps: [
      ["Requirements", "Capture workload and site requirements."],
      ["Specify", "Build a bill of materials and compare compatible configurations."],
      ["Source", "Check availability and lead times."],
      ["Schedule", "Align orders with the installation schedule."],
    ],
    idealFor: ["GPU and AI server purchases", "Workstation fleets", "Data centre expansions", "Bulk and trade orders"],
    related: ["systems-integration", "gaming-pc-builds", "data-centre-builds"],
  },
];

export const serviceBySlug = Object.fromEntries(serviceList.map(s => [s.slug, s]));
export const enterpriseServices = serviceList.filter(s => !builds.includes(s.slug));
