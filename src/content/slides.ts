import type { SlideData } from "@/types/content";

/* Homepage slides. Artwork and copy come from the client's banner designs; "\n" in a label marks the line break. */

/** Slide 1 */
export const industrialRadiatorsSlide: SlideData = {
  slug: "industrial-radiators",
  title: ["Industrial Radiators", "Diesel, Gas & HFO Engines"],
  shortName: "Industrial Radiators",
  accent: "#E31E24",
  image: "/slides/industrial-radiators/banner.webp",
  imageAlt: "Green, black and yellow industrial engine radiators with fans in front of a refinery",
  imageType: "photo",
  scene: "/slides/industrial-radiators/banner.webp",
  sceneHasAlpha: true,
  summary: "Design, manufacturing and repair of industrial radiators for diesel, gas and HFO engines.",
  features: [
    { icon: "radiator", label: "Industrial Heavy Duty Radiator Cores in Copper and Aluminium" },
    { icon: "gear", label: "Replacement cores for CAT, Cummins, Perkins, MTU, Waukesha, Doosan, Jenbacher and others" },
  ],
  benefitsTitle: "Our Services",
  benefits: [
    { icon: "compass", label: "Cooling\nCircuit Design" },
    { icon: "factory", label: "In-House\nManufacture" },
    { icon: "wrench", label: "Repair &\nRefurbishment" },
    { icon: "pin", label: "Installation\nAcross Pakistan" },
  ],
  href: "/solutions/industrial-radiators",
};

/** Slide 2 */
export const remoteRadiatorsSlide: SlideData = {
  slug: "remote-radiators",
  title: ["Remote Radiators &", "Cooling System Design"],
  shortName: "Remote Radiators & Cooling Systems",
  accent: "#E31E24",
  image: "/slides/remote-radiators/banner.webp",
  imageAlt: "Four-fan remote radiator piped to an industrial engine: hot water flows to the radiator and cooled water returns to the engine",
  imageType: "photo",
  scene: "/slides/remote-radiators/banner.webp",
  sceneHasAlpha: true,
  summary: "Design and development of remote radiators and cooling systems for industrial engines & power plants.",
  features: [
    { icon: "fan", label: "High-Efficiency Remote Radiators" },
    { icon: "gear", label: "Custom Design & Integration" },
    { icon: "shield", label: "Installation, Commissioning & Support" },
  ],
  benefitsTitle: "Closed Circuit Benefits",
  benefits: [
    { icon: "drop", label: "Water\nSavings" },
    { icon: "chart", label: "Fast\nROI" },
    { icon: "flask", label: "No\nChemicals" },
    { icon: "truck", label: "Movability" },
  ],
  href: "/solutions/remote-radiators",
};

/** Slide 3 */
export const heatExchangersSlide: SlideData = {
  slug: "heat-exchangers",
  title: ["Heat Exchanger Designs for", "Various Industrial Applications"],
  shortName: "Heat Exchangers",
  accent: "#E31E24",
  image: "/slides/heat-exchangers/banner-v3.webp",
  imageAlt: "Stainless shell and tube heat exchanger with finned coil exchangers, and close-ups of copper bends, spiral finned tubes and a tube bundle",
  imageType: "photo",
  scene: "/slides/heat-exchangers/banner-v3.webp",
  sceneHasAlpha: true,
  summary: "High-Efficiency Thermal Solutions for",
  summaryAccent: "Process Cooling, Heating & Steam Applications.",
  features: [
    { icon: "hx", label: "Shell & Tube Heat Exchangers" },
    { icon: "coil", label: "HVAC Coils" },
    { icon: "steam", label: "Steam Dryer Coils" },
    { icon: "layers", label: "Finned Tubes (Spiral / Helical)" },
    { icon: "gear", label: "Custom Design & Fabrication" },
    { icon: "wrench", label: "Installation, Testing & Support" },
  ],
  benefitsTitle: "Industries We Serve",
  benefits: [
    { icon: "factory", label: "Power\nPlants" },
    { icon: "derrick", label: "Oil & Gas" },
    { icon: "flask", label: "Chemical\n& Process" },
    { icon: "layers", label: "Steel &\nMetal" },
    { icon: "fan", label: "HVAC\n& AHU" },
    { icon: "pill", label: "Pharma-\nceuticals" },
    { icon: "paper", label: "Pulp &\nPaper" },
  ],
  href: "/solutions/heat-exchangers",
};

/** Slide 4 */
export const coolersSlide: SlideData = {
  slug: "oil-air-fuel-coolers",
  title: ["Aluminium Coolers", "for Oil, Air, Fuel & Gas"],
  shortName: "Aluminium Coolers",
  accent: "#E31E24",
  image: "/slides/oil-air-fuel-coolers/banner.webp",
  imageAlt: "Yellow, black, silver and blue oil and air coolers with a stainless shell and tube cooler",
  imageType: "photo",
  scene: "/slides/oil-air-fuel-coolers/banner.webp",
  sceneHasAlpha: true,
  summary: "High-efficiency aluminium coolers for oil, air, fuel and gas applications.",
  features: [
    { icon: "drop", label: "Oil Coolers (Hydraulic & Lubrication)" },
    { icon: "wind", label: "Air Coolers (Compressed Air & Charge Air)" },
    { icon: "fuel", label: "Fuel Coolers (Diesel & Industrial Fuel Systems)" },
    { icon: "flame", label: "Gas Coolers" },
  ],
  benefitsTitle: "Key Benefits",
  benefits: [
    { icon: "snow", label: "Efficient\nHeat Removal" },
    { icon: "shield", label: "Rugged &\nReliable" },
    { icon: "gear", label: "Long\nService Life" },
    { icon: "layers", label: "Custom\nConfigurations" },
    { icon: "chart", label: "For Industrial, Mobile\n& Heavy Equipment" },
  ],
  href: "/solutions/air-oil-coolers",
};

/** Slide 5 */
export const hvacCoilsSlide: SlideData = {
  slug: "hvac-coils",
  title: ["HVAC Coils &", "Steam Dryer Coils"],
  shortName: "HVAC & Steam Dryer Coils",
  accent: "#E31E24",
  image: "/slides/hvac-coils/banner.webp",
  imageAlt: "Steam dryer coil and copper-tube HVAC coil, with close-ups of copper bends and spiral finned tubes",
  imageType: "photo",
  scene: "/slides/hvac-coils/banner.webp",
  sceneHasAlpha: true,
  summary: "High-efficiency thermal exchange & finned tube coil solutions for",
  summaryAccent: "industrial & commercial systems.",
  features: [
    { icon: "coil", label: "HVAC Coils" },
    { icon: "steam", label: "Steam Dryer Coils" },
    { icon: "layers", label: "Spiral Finned Tubes" },
    { icon: "weld", label: "Custom Fabrication" },
    { icon: "wrench", label: "Installation & Testing" },
    { icon: "gear", label: "Maintenance & Retubing" },
  ],
  benefitsTitle: "Industries We Serve",
  benefits: [
    { icon: "shirt", label: "Textile &\nDyeing" },
    { icon: "utensils", label: "Food &\nBeverage" },
    { icon: "factory", label: "Power\nPlants" },
    { icon: "flask", label: "Chemical\n& Process" },
    { icon: "fan", label: "HVAC\n& AHU" },
    { icon: "pill", label: "Pharma-\nceuticals" },
    { icon: "paper", label: "Pulp &\nPaper" },
  ],
  href: "/solutions/hvac-solutions",
};

/** Slide 6 */
export const ductingSlide: SlideData = {
  slug: "ducting-systems",
  title: ["Ventilation & Ducting", "HVAC Supplies & Services"],
  shortName: "Ventilation, Ducting & HVAC Supplies",
  accent: "#E31E24",
  image: "/slides/ducting-systems/banner.webp",
  imageAlt: "Industrial exhaust fan, spiral ductwork and an air handling unit on a factory mezzanine",
  imageType: "photo",
  scene: "/slides/ducting-systems/banner.webp",
  sceneHasAlpha: true,
  summary: "Ventilation, ducting and general HVAC supplies and services for",
  summaryAccent: "industrial & commercial facilities.",
  features: [
    { icon: "wind", label: "System Design & Airflow Sizing" },
    { icon: "duct", label: "General HVAC Supplies & Services" },
    { icon: "cube", label: "Spiral & Rectangular Duct Packages" },
    { icon: "compass", label: "Custom Fabrication & Fittings" },
    { icon: "wrench", label: "Installation & Commissioning" },
    { icon: "gear", label: "Maintenance & Performance Upgrades" },
  ],
  benefitsTitle: "Industries We Serve",
  benefits: [
    { icon: "generator", label: "Generator &\nEngine Cooling" },
    { icon: "derrick", label: "Oil & Gas\nFacilities" },
    { icon: "microscope", label: "Pharmaceutical\n& Cleanrooms" },
    { icon: "shirt", label: "Textile &\nGarment Mills" },
    { icon: "utensils", label: "Food & Process\nIndustries" },
  ],
  href: "/solutions/hvac-solutions",
};

/** Slide 7 */
export const vehicleRadiatorsSlide: SlideData = {
  slug: "vehicle-radiators",
  title: ["Copper & Aluminium Radiators", "Passenger Cars, Commercial\nVehicles & Tractors"],
  shortName: "Car, Truck & Tractor Radiators",
  accent: "#E31E24",
  image: "/slides/vehicle-radiators/banner.webp",
  imageAlt: "Truck, tractor and passenger car radiators and an intercooler, with a car, truck and tractor behind them",
  imageType: "photo",
  scene: "/slides/vehicle-radiators/banner.webp",
  sceneHasAlpha: true,
  summary: "Copper and aluminium radiators for engine cooling in",
  summaryAccent: "passenger cars, commercial vehicles & tractors.",
  features: [
    { icon: "car", label: "Passenger Car Radiators" },
    { icon: "bus", label: "Truck & Bus Radiators" },
    { icon: "tractor", label: "Tractor Radiators" },
  ],
  benefitsTitle: "Industries We Serve",
  benefits: [
    { icon: "car", label: "Automotive" },
    { icon: "truck", label: "Commercial\nTransport" },
    { icon: "tractor", label: "Agriculture" },
    { icon: "wrench", label: "Fleet &\nWorkshops" },
  ],
  href: "/solutions/automotive-radiators",
};

/** Slide 8 */
export const conveyorSlide: SlideData = {
  slug: "conveyor-systems",
  title: ["Conveyor Systems &", "Fabrication, Machine Works"],
  shortName: "Conveyor Systems & Fabrication",
  accent: "#E31E24",
  image: "/slides/conveyor-systems/banner.webp",
  imageAlt: "Steel-frame industrial building under construction, with two roller conveyor installations",
  imageType: "photo",
  scene: "/slides/conveyor-systems/banner.webp",
  sceneHasAlpha: true,
  summary: "Integrated conveyor & structural fabrication solutions for",
  summaryAccent: "industrial & process facilities.",
  features: [
    { icon: "hydraulic", label: "Conveyor Systems" },
    { icon: "weld", label: "Mechanical Fabrication" },
    { icon: "beam", label: "Steel Structure & Platform" },
    { icon: "gear", label: "Machine Works & Assembly" },
    { icon: "wrench", label: "Installation & Commissioning" },
    { icon: "shield", label: "Maintenance & Performance Upgrades" },
  ],
  benefitsTitle: "Industries We Serve",
  benefits: [
    { icon: "truck", label: "Cement\nIndustry" },
    { icon: "pickaxe", label: "Mining &\nMinerals" },
    { icon: "factory", label: "Power\nPlants" },
    { icon: "flask", label: "Chemical\n& Process" },
    { icon: "layers", label: "Steel &\nMetal" },
    { icon: "leaf", label: "Fertilizer\nIndustry" },
    { icon: "bricks", label: "Construction\n& Infrastructure" },
  ],
  href: "/solutions/industrial-fabrication",
};
