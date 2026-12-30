import type { Service } from "@/types/content";

/**
 * Single source of truth for every solution.
 * Add a new object here to create a new slide, dropdown entry, footer link and /solutions/[slug] page.
 * Content is drawn from the company's existing website; avoid adding unverified specifications.
 */
export const services: Service[] = [
  {
    slug: "industrial-radiators",
    title: ["Industrial", "Radiators"],
    shortName: "Industrial Radiators",
    accent: "#E31E24",
    image: "/images/svc-industrial-radiators.webp",
    imageAlt: "Large remote radiator for a CAT 3516 gas engine in the Maxim workshop",
    imageType: "photo",
    scene: "/slides/industrial-radiators/scene-v2.webp",
    summary: "Industrial radiator design, manufacturing, repair and cooling solutions for demanding applications.",
    intro: [
      "Maxim designs, manufactures, repairs and refurbishes remote radiators, engine-mounted radiators, diesel and gas generator radiators and special-purpose radiators.",
      "Every unit starts with the engine’s cooling circuit — heat rejection, ambient conditions and site layout — so the radiator is matched to the duty instead of approximated from a catalogue.",
    ],
    features: [
      { icon: "radiator", label: "Industrial Radiator Manufacturing" },
      { icon: "cube", label: "Radiator Core Manufacturing" },
      { icon: "compass", label: "Custom Radiator Design" },
      { icon: "fan", label: "Industrial Cooling Systems" },
    ],
    capabilities: [
      "Diesel & gas engine industrial radiators",
      "Remote radiators with fan systems",
      "Engine cooling system & circuit design",
      "Radiator repair, recoring & refurbishment",
      "Turnkey projects, installation & commissioning across Pakistan",
    ],
    applications: ["Gas & diesel generator sets", "Captive power plants", "Industrial engines", "Special-purpose cooling duties"],
    benefits: [
      { icon: "compass", label: "Cooling circuit design" },
      { icon: "weld", label: "In-house manufacture" },
      { icon: "wrench", label: "Repair & refurbishment" },
      { icon: "pin", label: "Installation across Pakistan" },
    ],
    tags: [
      { label: "Built by Maxim", value: "CAT 3516 gas engine remote radiator" },
      { label: "Scope", value: "Design · Manufacture · Repair · Refurbish" },
    ],
    related: ["heavy-machinery-radiators", "air-oil-coolers", "heat-exchangers"],
    metaDescription:
      "Remote, engine-mounted, diesel and gas generator radiators designed, manufactured and refurbished by Maxim Thermal Engineering in Karachi.",
  },
  {
    slug: "remote-radiators",
    title: ["Remote", "Radiators"],
    shortName: "Remote Radiators",
    accent: "#E31E24",
    image: "/images/svc-remote-radiators.webp",
    imageAlt: "Four-fan remote radiator piped to an industrial engine",
    imageType: "photo",
    summary: "Remote radiators and cooling system design for industrial engines and power plants.",
    intro: [
      "A remote radiator sits away from the engine. Hot water flows from the engine to the radiator and cooled water returns in a closed circuit.",
      "We design the cooling circuit around your engine and site, then build, install and commission the system.",
    ],
    features: [
      { icon: "fan", label: "High-Efficiency Remote Radiators" },
      { icon: "gear", label: "Custom Design & Integration" },
      { icon: "compass", label: "Cooling Circuit Design" },
      { icon: "shield", label: "Installation & Commissioning" },
    ],
    capabilities: [
      "Remote radiators with fan systems",
      "Cooling circuit design and development",
      "Integration with existing engines and piping",
      "Installation, commissioning and support",
      "Repair and refurbishment",
    ],
    applications: ["Industrial engines", "Power plants", "Diesel & gas generator sets", "Captive power plants"],
    benefits: [
      { icon: "drop", label: "Water savings" },
      { icon: "chart", label: "Fast ROI" },
      { icon: "flask", label: "No chemicals" },
      { icon: "truck", label: "Movability" },
    ],
    tags: [
      { label: "Circuit", value: "Closed loop, engine to radiator and back" },
      { label: "Scope", value: "Design · Build · Install · Support" },
    ],
    related: ["industrial-radiators", "heat-exchangers", "air-oil-coolers"],
    metaDescription:
      "Remote radiator design, manufacturing and installation for generators, industrial engines and power plants in Pakistan.",
  },
  {
    slug: "heavy-machinery-radiators",
    title: ["Heavy Machinery", "Radiators"],
    shortName: "Heavy Machinery Radiators",
    accent: "#0878C9",
    image: "/images/svc-heavy-machinery.webp",
    imageAlt: "Heavy-duty radiator on a wheel loader at a mining site",
    imageType: "photo",
    summary:
      "Heavy-duty radiators and coolers that keep earthmoving, construction and mining equipment at optimal temperature in dust, heat and continuous duty.",
    intro: [
      "Heavy machinery works in dust, heat and long shifts. Our radiators and coolers are built to keep that equipment at optimal temperature, improve performance and extend its working life.",
      "We supply replacement radiators and repair existing units for the full range of earthmoving and lifting equipment.",
    ],
    features: [
      { icon: "excavator", label: "Earthmoving Equipment Radiators" },
      { icon: "generator", label: "Generator Radiators" },
      { icon: "truck", label: "Construction Machinery Cooling" },
      { icon: "wrench", label: "Heavy-Duty Radiator Repair" },
    ],
    capabilities: [
      "Excavator & wheel loader radiators",
      "Bulldozer & dump truck radiators",
      "Motor grader & crane radiators",
      "Drilling rig & mining equipment radiators",
      "Combined radiator and oil cooler packages",
    ],
    applications: ["Construction sites", "Quarries & mines", "Ports & lifting operations", "Equipment rental fleets"],
    benefits: [
      { icon: "shield", label: "Built for harsh sites" },
      { icon: "cube", label: "Replacement cores" },
      { icon: "wrench", label: "Repair & recore" },
      { icon: "pin", label: "Nationwide support" },
    ],
    tags: [
      { label: "Equipment", value: "Excavators · Loaders · Dump trucks · Cranes" },
      { label: "Focus", value: "Longer equipment lifespan" },
    ],
    related: ["industrial-radiators", "air-oil-coolers", "industrial-fabrication"],
    metaDescription:
      "Radiators and coolers for excavators, wheel loaders, bulldozers, dump trucks, graders, cranes and mining equipment from Maxim Thermal Engineering.",
  },
  {
    slug: "automotive-radiators",
    title: ["Automotive", "Radiators"],
    shortName: "Automotive Radiators",
    accent: "#0878C9",
    image: "/images/svc-automotive-radiators.webp",
    imageAlt: "Truck, tractor and passenger car radiators with an intercooler",
    imageType: "photo",
    summary: "Copper and aluminium radiators for passenger cars, commercial vehicles, three-wheelers and tractors.",
    intro: [
      "We make radiators for passenger cars, three-wheelers, commercial vehicles and tractors.",
      "Tell us the vehicle type, model and engine, and share the existing radiator or its fitment, so we can match the size, mounting and connections.",
    ],
    features: [
      { icon: "car", label: "Passenger Car Radiators" },
      { icon: "bus", label: "Truck & Bus Radiators" },
      { icon: "tractor", label: "Tractor Radiators" },
      { icon: "radiator", label: "Copper & Aluminium Cores" },
    ],
    capabilities: [
      "Passenger car and three-wheeler radiators",
      "Truck and bus radiators",
      "Tractor radiators",
      "Intercoolers",
      "Fitment check for dimensions, mounting and connections",
    ],
    applications: ["Automotive", "Commercial transport", "Agriculture", "Fleets & workshops"],
    benefits: [
      { icon: "compass", label: "Matched to your vehicle" },
      { icon: "cube", label: "Copper or aluminium" },
      { icon: "wrench", label: "Fleet & workshop support" },
      { icon: "pin", label: "Made in Pakistan" },
    ],
    tags: [
      { label: "Vehicles", value: "Cars · Trucks · Buses · Tractors" },
      { label: "Materials", value: "Copper · Aluminium" },
    ],
    related: ["heavy-machinery-radiators", "industrial-radiators", "air-oil-coolers"],
    metaDescription:
      "Car, truck, bus, tractor and three-wheeler radiators in copper and aluminium from Maxim Thermal Engineering, Pakistan.",
  },
  {
    slug: "heat-exchangers",
    title: ["Heat", "Exchangers"],
    shortName: "Heat Exchangers",
    accent: "#E31E24",
    image: "/images/svc-heat-exchangers.webp",
    imageAlt: "Stainless shell and tube heat exchanger beside a finned-tube coil exchanger",
    imageType: "cutout",
    scene: "/slides/heat-exchangers/scene.webp",
    summary:
      "Design & fabrication of high-performance heat exchangers for industrial cooling, heat recovery and process applications.",
    intro: [
      "From shell-and-tube units for process water cooling to finned-tube coils and plate exchangers, we size and fabricate heat exchangers around the fluids, temperatures and space you actually have.",
      "We also overhaul existing exchangers, including complete tube bundle replacement.",
    ],
    features: [
      { icon: "hx", label: "Shell & Tube Heat Exchangers" },
      { icon: "plate", label: "Plate Heat Exchangers" },
      { icon: "coil", label: "Finned-Tube Coils" },
      { icon: "gear", label: "Thermal Design & Sizing" },
    ],
    capabilities: [
      "Shell & tube heat exchangers",
      "Water-to-water heat exchangers",
      "Finned-tube and air-cooled exchangers",
      "Steam condensing units",
      "Tube bundle replacement & overhauling",
    ],
    applications: ["Process water cooling", "Steam condensation", "Heat recovery", "Oil & chemical process plant"],
    benefits: [
      { icon: "gauge", label: "Sized to your duty" },
      { icon: "weld", label: "Fabricated in-house" },
      { icon: "wrench", label: "Tube bundle overhaul" },
      { icon: "layers", label: "Install & commission" },
    ],
    tags: [
      { label: "Types", value: "Shell & tube · Plate · Finned-tube" },
      { label: "Duty", value: "Cooling · Heating · Heat recovery" },
    ],
    related: ["waste-heat-recovery", "boiler-engineering", "custom-thermal-solutions"],
    metaDescription:
      "Shell and tube, plate and finned-tube heat exchangers designed, fabricated and overhauled by Maxim Thermal Engineering, Pakistan.",
  },
  {
    slug: "waste-heat-recovery",
    title: ["Waste Heat", "Recovery"],
    shortName: "Waste Heat Recovery",
    accent: "#F07C1A",
    image: "/images/svc-waste-heat.webp",
    imageAlt: "Stainless shell and tube heat exchangers with steam piping in a process plant",
    imageType: "photo",
    summary: "Recover energy from engine exhaust and flue gas to pre-heat water, raise steam and cut fuel consumption.",
    intro: [
      "Engines, boilers and furnaces send a large share of their fuel energy out of the stack. Waste heat recovery equipment captures part of that heat and puts it back to work as hot water, steam or pre-heated air.",
      "We assess the exhaust source, then design and fabricate the recovery exchanger and its integration with your plant.",
    ],
    features: [
      { icon: "flame", label: "Exhaust Heat Recovery" },
      { icon: "steam", label: "Flue Gas Heat Recovery" },
      { icon: "economizer", label: "Boiler Economizers" },
      { icon: "boiler", label: "Waste Heat Boilers" },
    ],
    capabilities: [
      "Generator exhaust heat recovery",
      "Flue gas heat recovery units",
      "Boiler economizers",
      "Waste heat boilers",
      "Integration with existing hot water and steam systems",
    ],
    applications: ["Gas & diesel gensets", "Industrial boilers", "Furnaces & ovens", "Process exhaust streams"],
    benefits: [
      { icon: "leaf", label: "Lower fuel use" },
      { icon: "thermo", label: "Exhaust-matched design" },
      { icon: "economizer", label: "Retrofit friendly" },
      { icon: "layers", label: "Turnkey delivery" },
    ],
    tags: [
      { label: "Sources", value: "Gensets · Boilers · Furnaces · Process exhaust" },
      { label: "Try it", value: "Use the live recovery calculator" },
    ],
    related: ["boiler-engineering", "heat-exchangers", "custom-thermal-solutions"],
    metaDescription:
      "Exhaust and flue gas heat recovery, economizers and waste heat boilers to cut fuel use — Maxim Thermal Engineering, Karachi.",
  },
  {
    slug: "hvac-solutions",
    title: ["HVAC", "Solutions"],
    shortName: "HVAC Solutions",
    accent: "#0878C9",
    image: "/images/svc-hvac.webp",
    imageAlt: "Rooftop air handling units, ducting and condensers at sunset",
    imageType: "photo",
    scene: "/slides/hvac-solutions/scene.webp",
    summary:
      "Industrial HVAC design, supply and installation — from air handling and ducting to chillers and cooling towers.",
    intro: [
      "We deliver HVAC systems designed around the facility: air handling units, ventilation, fresh air and exhaust, ducting, chillers and cooling towers.",
      "Our coil manufacturing capability means AHU, condenser and evaporator coils can be built or replaced in-house — including the AHU condenser coil project delivered at Engro.",
    ],
    features: [
      { icon: "snow", label: "Industrial HVAC Systems" },
      { icon: "fan", label: "Ventilation Systems" },
      { icon: "duct", label: "Fresh Air & Exhaust Systems" },
      { icon: "tower", label: "Chiller & Cooling Tower Installation" },
      { icon: "pipe", label: "Air Ducting" },
      { icon: "wrench", label: "HVAC Maintenance" },
    ],
    capabilities: [
      "AHU supply & installation",
      "Air ducting and ventilation",
      "Chiller and cooling tower installation",
      "Chilled water piping",
      "AHU, condenser & evaporator coil manufacturing",
      "HVAC maintenance and retrofit services",
    ],
    applications: ["Factories & warehouses", "Commercial buildings", "Hospitals", "Process plant utilities"],
    benefits: [
      { icon: "compass", label: "Load-based design" },
      { icon: "coil", label: "Coil manufacturing" },
      { icon: "layers", label: "Installation" },
      { icon: "headset", label: "Maintenance & retrofit" },
    ],
    tags: [
      { label: "Systems", value: "AHU · Ducting · Chillers · Cooling towers" },
      { label: "Coils", value: "AHU, condenser & evaporator coils" },
    ],
    related: ["industrial-fabrication", "heat-exchangers", "custom-thermal-solutions"],
    metaDescription:
      "Industrial HVAC: AHUs, ventilation, ducting, chillers, cooling towers and coil manufacturing from Maxim Thermal Engineering.",
  },
  {
    slug: "boiler-engineering",
    title: ["Boiler", "Engineering"],
    shortName: "Boiler Engineering",
    accent: "#6B4FBB",
    image: "/images/svc-boiler.webp",
    imageAlt: "Large flanged pressure vessels and exchangers in a fabrication hall",
    imageType: "photo",
    summary:
      "Boiler solutions and heat-recovery add-ons that improve steam generation efficiency and integrate cleanly with existing plant.",
    intro: [
      "Steam is expensive to raise. We supply boiler-side equipment — economizers, heat recovery and system integration — that helps existing boilers produce the same steam with less fuel.",
      "Projects are scoped around your current boiler house so new equipment fits the existing layout, piping and controls.",
    ],
    features: [
      { icon: "boiler", label: "Industrial Boiler Solutions" },
      { icon: "economizer", label: "Boiler Economizers" },
      { icon: "steam", label: "Steam Generation" },
      { icon: "layers", label: "Thermal System Integration" },
    ],
    capabilities: [
      "Boiler economizers",
      "Steam system components",
      "Flue gas heat recovery",
      "Thermal system integration with existing plant",
    ],
    applications: ["Textile & processing mills", "Food & beverage plants", "Hospitals", "Chemical process plant"],
    benefits: [
      { icon: "gauge", label: "Efficiency focused" },
      { icon: "weld", label: "Pressure-part fabrication" },
      { icon: "layers", label: "System integration" },
      { icon: "headset", label: "After-sales support" },
    ],
    tags: [
      { label: "Scope", value: "Boilers · Economizers · Steam systems" },
      { label: "Integration", value: "Fits existing plant & controls" },
    ],
    related: ["waste-heat-recovery", "heat-exchangers", "industrial-fabrication"],
    metaDescription:
      "Boiler economizers, steam system equipment and thermal integration that improve boiler efficiency — Maxim Thermal Engineering.",
  },
  {
    slug: "industrial-fabrication",
    title: ["Industrial", "Fabrication"],
    shortName: "Industrial Fabrication",
    accent: "#0F9D8F",
    image: "/images/svc-fabrication.webp",
    imageAlt: "Fabricated steel access platform with staircase and stainless process piping",
    imageType: "cutout",
    summary:
      "Steel, structural and equipment fabrication from our own workshops, built to drawing and delivered ready for installation.",
    intro: [
      "Our workshops in Karachi, Lahore and Faisalabad fabricate structural steel, equipment skids, platforms, tanks and industrial piping.",
      "Because the same team designs and builds our thermal equipment, fabrication is controlled from drawing to dispatch.",
    ],
    features: [
      { icon: "weld", label: "Industrial Steel Fabrication" },
      { icon: "cube", label: "Custom Equipment Fabrication" },
      { icon: "beam", label: "Structural Fabrication" },
      { icon: "pipe", label: "Industrial Piping" },
    ],
    capabilities: [
      "Structural steel frames and platforms",
      "Equipment skids and bases",
      "Industrial piping systems",
      "Tanks and vessels",
      "Custom equipment fabrication to drawing",
    ],
    applications: ["Plant expansions", "Equipment installation", "Utility piping", "Access platforms & structures"],
    benefits: [
      { icon: "compass", label: "Built to drawing" },
      { icon: "weld", label: "Own workshops" },
      { icon: "beam", label: "Structural & skids" },
      { icon: "truck", label: "Delivered to site" },
    ],
    tags: [
      { label: "Workshops", value: "Karachi · Lahore · Faisalabad" },
      { label: "Output", value: "Skids · Platforms · Frames · Piping" },
    ],
    related: ["custom-thermal-solutions", "hvac-solutions", "boiler-engineering"],
    metaDescription:
      "Structural steel, skids, platforms, tanks and industrial piping fabricated in Maxim Thermal Engineering’s own workshops.",
  },
  {
    slug: "air-oil-coolers",
    title: ["Air & Oil", "Coolers"],
    shortName: "Air & Oil Coolers",
    accent: "#12A9C9",
    image: "/images/svc-air-oil-coolers.webp",
    imageAlt: "Air-cooled oil coolers with fan and bar-and-plate cores",
    imageType: "photo",
    summary: "Air-cooled oil coolers, aftercoolers and cooling coils for compressors, hydraulics and power units.",
    intro: [
      "Stable oil and air temperatures protect compressors, hydraulics and engines. We build and repair oil coolers, air coolers, fuel coolers and aftercoolers for industrial and mobile equipment.",
      "Coolers are supplied for major air compressor brands, as well as mining machinery and thermal oil systems.",
    ],
    features: [
      { icon: "drop", label: "Air Cooled Oil Coolers" },
      { icon: "hydraulic", label: "Hydraulic Oil Cooling" },
      { icon: "coil", label: "Industrial Cooling Coils" },
      { icon: "cube", label: "Custom Cooling Assemblies" },
    ],
    capabilities: [
      "Air compressor oil coolers and aftercoolers",
      "Aftercoolers with moisture separators",
      "Hydraulic oil coolers",
      "Thermal oil coolers",
      "Fuel coolers and combination coolers",
    ],
    applications: ["Air compressors", "Hydraulic power units", "Mining machinery", "Thermal oil systems"],
    benefits: [
      { icon: "thermo", label: "Stable oil temperature" },
      { icon: "cube", label: "Drop-in replacements" },
      { icon: "fan", label: "Fan-cooled packages" },
      { icon: "wrench", label: "Repair & cleaning" },
    ],
    tags: [
      { label: "Applications", value: "Compressors · Hydraulics · Gearboxes" },
      { label: "Formats", value: "Bar & plate · Tube & fin · Fan-cooled" },
    ],
    related: ["industrial-radiators", "heavy-machinery-radiators", "heat-exchangers"],
    metaDescription:
      "Oil coolers, air coolers, aftercoolers and hydraulic coolers for compressors and industrial equipment — Maxim Thermal Engineering.",
  },
  {
    slug: "custom-thermal-solutions",
    title: ["Custom Thermal", "Solutions"],
    shortName: "Custom Thermal Solutions",
    accent: "#C2187A",
    image: "/images/svc-custom-thermal.webp",
    imageAlt: "Range of custom radiators, fan coolers and heat exchangers in a factory",
    imageType: "photo",
    summary:
      "When an off-the-shelf unit won’t fit, we engineer one that does — from the first heat-load calculation to commissioning.",
    intro: [
      "Some cooling and heating problems don’t match a standard product: unusual fluids, tight spaces, retrofits into existing plant or one-off machines.",
      "We start from the heat load and site constraints, then design, build and commission equipment for that specific duty — such as the hot air generator we built for PET drying.",
    ],
    features: [
      { icon: "compass", label: "Thermal System Design" },
      { icon: "gear", label: "Custom Engineering" },
      { icon: "cube", label: "Equipment Development" },
      { icon: "layers", label: "Turnkey Thermal Solutions" },
    ],
    capabilities: [
      "Heat-load analysis and equipment sizing",
      "Bespoke heat transfer equipment",
      "Industrial air heaters and hot air generators",
      "Retrofit solutions for existing plant",
      "Turnkey design, build and commissioning",
    ],
    applications: ["One-off process duties", "Plant retrofits", "OEM machine cooling", "Drying and process heating"],
    benefits: [
      { icon: "gauge", label: "Heat-load analysis" },
      { icon: "compass", label: "Bespoke design" },
      { icon: "weld", label: "Prototype & build" },
      { icon: "layers", label: "Turnkey commissioning" },
    ],
    tags: [
      { label: "Approach", value: "Heat-load first, equipment second" },
      { label: "Delivery", value: "Design → Build → Commission" },
    ],
    related: ["heat-exchangers", "industrial-fabrication", "waste-heat-recovery"],
    metaDescription:
      "Custom-engineered thermal equipment — heat-load analysis, bespoke design, fabrication and commissioning by Maxim Thermal Engineering.",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const serviceName = (s: Service) => s.shortName;
