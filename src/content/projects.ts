import type { Project } from "@/types/content";

/** Project references published on the company's existing website. */
export const featuredProject = {
  title: "AHU Condenser Coil Manufacturing and Installation at Engro",
  category: "HVAC coils",
  image: "/images/proj-engro-ahu-coil.webp",
  imageAlt: "Copper-tube, aluminium-fin AHU condenser coils",
  solution: "hvac-solutions",
};

export const projects: Project[] = [
  { title: "CAT 3516 Gas Engine Remote Radiator", detail: "Remote radiator manufactured by Maxim for a gas genset.", category: "Radiators", solution: "industrial-radiators" },
  { title: "Remote Radiator System — JGS420", detail: "Engine cooling solution for a gas engine installation.", category: "Radiators", solution: "industrial-radiators" },
  { title: "Shell & Tube Heat Exchanger", detail: "Process water cooling application.", category: "Heat Exchangers", solution: "heat-exchangers" },
  { title: "Water-to-Water Heat Exchanger", detail: "Process water cooling.", category: "Heat Exchangers", solution: "heat-exchangers" },
  { title: "Steam Condensing Unit", detail: "Hospital steam condensation.", category: "Steam", solution: "boiler-engineering" },
  { title: "Tube Bundle Replacement", detail: "Shell & tube heat exchanger overhauling.", category: "Service & Repair", solution: "heat-exchangers" },
  { title: "Industrial Air Heater", detail: "Hot air generator for PET drying.", category: "Process Heat", solution: "custom-thermal-solutions" },
  { title: "Air Compressor Cooling System", detail: "Aftercooler with moisture separator.", category: "Coolers", solution: "air-oil-coolers" },
  { title: "Industrial Oil Cooler", detail: "Thermal oil cooling system.", category: "Coolers", solution: "air-oil-coolers" },
];
