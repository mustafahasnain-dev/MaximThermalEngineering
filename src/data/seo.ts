// SEO data for every page: titles (50–60 chars), descriptions (140–160 chars), breadcrumb names,
// and, for service pages, the extra copy and FAQs shown on the page (FAQPage schema uses the same text).
// Facts only: no invented clients, certifications, lead times or figures.

export type Faq = { q: string; a: string };
export type ServiceSeo = {
  name: string; // service name for schema and breadcrumbs
  serviceType: string;
  title: string;
  description: string;
  industries: string[];
  materials: string;
  /** "Types we build": short items, shown under a heading on the page. */
  types?: { h: string; p: string }[];
  maintenance: string[];
  why: string;
  faqs: Faq[];
  related: string[]; // other service slugs
  posts: string[]; // guide slugs (see src/data/guides)
};

export const home = {
  title: 'Industrial Radiators & Heat Exchangers in Pakistan | Maxim',
  description: 'Maxim Thermal Engineering manufactures industrial radiators, heat exchangers, oil coolers and HVAC coils in Pakistan. Design, repair and installation. Get a quote.',
  h1: 'Industrial Radiators & Heat Exchanger Manufacturer in Pakistan',
};

// Plain pages (not services).
export const pagesSeo: Record<string, { title: string; description: string; name: string }> = {
  'about-us': {
    name: 'About us',
    title: 'About Maxim Thermal Engineering | Karachi, Pakistan',
    description: 'Maxim Thermal Engineering designs, builds and repairs industrial radiators, heat exchangers and cooling systems from Karachi, Faisalabad and Lahore in Pakistan.',
  },
  'contact-us': {
    name: 'Contact us',
    title: 'Contact Maxim Thermal Engineering | Karachi & Lahore',
    description: 'Contact Maxim Thermal Engineering in Karachi, Faisalabad or Lahore for radiator, heat exchanger, cooler and HVAC enquiries. Call or WhatsApp +92 331 2448064.',
  },
  'packing-machines': {
    name: 'Packing Machines',
    title: 'Packing Machines | Maxim Thermal Engineering Group',
    description: 'Packing machines are supplied by our group company, Maxim Machines. Applications and key benefits of the automatic packing machines offered in Pakistan.',
  },
};

const tipsRadiator = [
  'Check coolant level and condition regularly, and use the coolant concentration your engine maker specifies.',
  'Clean the fins from the fan side with low-pressure air or water; high-pressure jets bend fins and block airflow.',
  'Watch the temperature trend: a slow rise over weeks usually means fouling inside the tubes or blocked fins.',
  'Inspect hoses, clamps and the radiator cap; a weak cap lowers the boiling point of the coolant.',
  'Plan a flush or rodding at overhaul intervals instead of waiting for overheating trips.',
];

export const services: Record<string, ServiceSeo> = {
  'industrial-radiators': {
    name: 'Industrial Radiators',
    serviceType: 'Industrial radiator design, manufacturing, repair and installation',
    title: 'Industrial Radiator Manufacturer in Pakistan | Maxim Thermal',
    description: 'Industrial radiators for diesel and gas generators and engines: remote and engine-mounted, new builds, retubing and repair across Pakistan. Request a quote today.',
    industries: ['Power generation and standby generators', 'Gas engines and compressors (oil & gas)', 'Textile mills', 'Cement plants', 'Pharmaceutical plants', 'Food and beverage processing', 'Hospitals and commercial buildings'],
    materials: 'Cores are built with copper or copper-alloy tubes and copper or aluminium fins, with brass or steel headers and tanks chosen for the coolant, pressure and site conditions. Frames and fan supports are fabricated steel, painted or galvanised for outdoor use.',
    maintenance: tipsRadiator,
    why: 'We design the radiator around the engine heat rejection, the site ambient temperature and the space available, then build, test and install it ourselves. The same team handles repair and retubing, so you deal with one supplier from first enquiry to commissioning.',
    faqs: [
      { q: 'Do you manufacture custom radiators for generators?', a: 'Yes. We design and manufacture custom radiators for diesel and gas generators, sized to the engine heat load, coolant flow and site ambient temperature, as engine-mounted or remote units.' },
      { q: 'What is a remote radiator?', a: 'A remote radiator is mounted away from the engine, usually outdoors or on a roof, with its own electric fans. It is used when the engine room cannot take enough cooling air or the engine-mounted radiator does not fit.' },
      { q: 'Do you repair and retube industrial radiators?', a: 'Yes. We repair, retube, recore and pressure-test existing industrial radiators, and replace damaged tanks, headers and fins where the core can be saved.' },
      { q: 'Which engines do you build radiators for?', a: 'We build radiators for diesel and gas engines used in generators, compressors and process equipment, including CAT, Perkins and Cummins engines. Send the engine model and duty and we will size the radiator.' },
      { q: 'What information do you need for a quote?', a: 'Send the engine make and model, power rating, site ambient temperature, coolant type, available space and whether you need an engine-mounted or remote unit. Photos of the existing radiator also help.' },
      { q: 'Do you install radiators outside Karachi?', a: 'Yes. We supply, install and commission radiators across Pakistan from our Karachi, Faisalabad and Lahore facilities.' },
    ],
    related: ['heavy-machinery', 'heat-exchanger', 'oil-coolers-air-coolers'],
    posts: ['how-industrial-radiators-work', 'remote-radiators-when-and-why', 'generator-radiator-repair-or-replacement'],
  },
  'heavy-machinery': {
    name: 'Heavy Machinery Radiators',
    serviceType: 'Heavy machinery radiator and cooler manufacturing and repair',
    title: 'Heavy Machinery Radiators & Coolers in Pakistan | Maxim',
    description: 'Radiators and coolers for excavators, loaders, dump trucks, cranes, drilling rigs and mining equipment. New cores, repair and recoring in Pakistan. Get a quote.',
    industries: ['Construction', 'Mining and quarrying', 'Ports and material handling', 'Oil & gas drilling', 'Cement plants', 'Agriculture'],
    materials: 'Heavy-duty cores use thicker copper-alloy or aluminium tubes and fins with reinforced side plates and mounts, so the radiator survives vibration, dust and high ambient temperatures.',
    maintenance: tipsRadiator,
    why: 'Heavy equipment loses money every hour it is parked. We match the original dimensions and connections so the radiator fits without modification, and we repair cores where that is faster than a replacement.',
    faqs: [
      { q: 'Which heavy machinery do you make radiators for?', a: 'We make and repair radiators for excavators, wheel loaders, bulldozers, dump trucks, motor graders, cranes, drilling rigs and mining equipment.' },
      { q: 'Can you match the original radiator size and connections?', a: 'Yes. We take the dimensions, mounting points and hose connections from the existing radiator or drawing so the new core fits without changes to the machine.' },
      { q: 'Is it better to repair or replace a heavy machinery radiator?', a: 'Repair is usually better when the core is sound and the damage is local, such as a cracked tank or a few leaking tubes. Replace or recore when many tubes are blocked or corroded.' },
      { q: 'Why does my machine overheat only in summer?', a: 'Summer overheating usually means the radiator has lost capacity from blocked fins or internal scale, which only shows when ambient temperature is high. Cleaning or recoring restores the margin.' },
      { q: 'Do you supply oil coolers for heavy equipment too?', a: 'Yes. We build hydraulic and engine oil coolers alongside radiators for heavy equipment.' },
    ],
    related: ['industrial-radiators', 'oil-coolers-air-coolers', 'automotive-radiators'],
    posts: ['generator-radiator-repair-or-replacement', 'how-industrial-radiators-work', 'choosing-an-industrial-oil-cooler'],
  },
  'automotive-radiators': {
    name: 'Automotive Radiators',
    serviceType: 'Automotive, three-wheeler and tractor radiator manufacturing and repair',
    title: 'Car, Tractor & Rickshaw Radiators in Pakistan | Maxim',
    description: 'Radiators for passenger cars, three-wheelers and tractors, built to the right fit and tolerances. Manufacturing, repair and recoring in Pakistan. Get a quote.',
    industries: ['Passenger cars', 'Three-wheelers (rickshaws)', 'Tractors and farm equipment', 'Light commercial vehicles'],
    materials: 'Automotive radiators use copper-brass or aluminium cores with plastic or metal tanks. We match the original core thickness, fin density and connections.',
    types: [
      { h: "Passenger car radiators", p: "Copper-brass and aluminium radiators for common car models, built to the original core size, fin density and hose positions." },
      { h: "Three-wheeler radiators", p: "Compact radiators for rickshaws and loaders that run long hours in city traffic, where airflow is low and heat is high." },
      { h: "Tractor radiators", p: "Heavy-duty radiators for tractor models in use across Pakistan, made to cope with dust, chaff and full-load field work." },
      { h: "Recoring and repair", p: "New cores fitted to existing tanks, tank and seam repairs, and pressure testing so the radiator goes back into service with confidence." },
    ],
    maintenance: tipsRadiator,
    why: 'We make radiators to the dimensions and tolerances the cooling system needs, not a loose approximation, so they fit and cool as the original did.',
    faqs: [
      { q: 'Do you make tractor radiators?', a: 'Yes. We make and repair radiators for all common tractor models, as well as three-wheelers and passenger cars.' },
      { q: 'Can a leaking car radiator be repaired?', a: 'Often yes. A leaking tank, seam or a few tubes can be repaired and pressure-tested. If the core is badly corroded or blocked, a new core is the better choice.' },
      { q: 'Copper-brass or aluminium radiator: which is better?', a: 'Copper-brass cores are easy to repair and handle rough conditions well. Aluminium cores are lighter and common on newer vehicles. We recommend the type that matches the original design.' },
      { q: 'How do I know my radiator is blocked?', a: 'Common signs are rising engine temperature, cool spots on the core, coolant loss and overheating under load or in traffic.' },
      { q: 'Do you supply radiators in bulk?', a: 'Yes. We take orders for single replacements and for batches. Contact us with the model and quantity.' },
    ],
    related: ['heavy-machinery', 'industrial-radiators', 'oil-coolers-air-coolers'],
    posts: ['how-industrial-radiators-work', 'generator-radiator-repair-or-replacement'],
  },
  'heat-exchanger': {
    name: 'Heat Exchangers',
    serviceType: 'Heat exchanger design, fabrication, repair and retubing',
    title: 'Heat Exchanger Manufacturer in Pakistan | Maxim Thermal',
    description: 'Shell and tube, finned tube and custom heat exchangers designed and fabricated in Pakistan, plus retubing, overhauling and repair. Request a quote today.',
    industries: ['Power plants', 'Oil & gas and petrochemical', 'Textile processing', 'Pharmaceuticals', 'Food and beverage', 'Chemical plants', 'Cement'],
    materials: 'We fabricate in carbon steel, stainless steel (304/316L), copper and copper alloys, selected for the fluids, temperatures, pressures and corrosion risk of each service.',
    types: [
      { h: "Shell and tube heat exchangers", p: "Fixed tubesheet, U-tube and removable bundle designs for water, oil, steam and process fluids." },
      { h: "Finned tube and air-cooled exchangers", p: "Air-cooled units for sites without reliable cooling water, built with copper or stainless tubes and aluminium or copper fins." },
      { h: "Steam condensers and heaters", p: "Condensing units and air heaters for steam and hot water service, such as hospital steam condensation and process drying." },
      { h: "Retubing and overhauling", p: "Tube replacement, bundle replacement, channel and shell repairs, and hydro-testing of existing exchangers." },
    ],
    maintenance: [
      'Track the approach temperature and pressure drop; both rise as tubes foul.',
      'Clean tubes on a schedule that matches the water quality, before scale starts to cut capacity.',
      'Treat cooling water to control scale, corrosion and biological growth.',
      'Hydro-test after repairs and at overhaul to find leaking tubes early.',
      'Plug or replace failed tubes before the number of plugged tubes limits capacity.',
    ],
    why: 'We design the exchanger for your actual duty, fluids and space, fabricate it in our own workshops and support it with retubing and overhauling for its whole life.',
    faqs: [
      { q: 'What is the difference between a radiator and a heat exchanger?', a: 'A radiator is a heat exchanger that cools a liquid, usually engine coolant, with air blown across finned tubes. "Heat exchanger" is the general term and often means liquid-to-liquid units such as shell and tube exchangers.' },
      { q: 'What types of heat exchangers do you make?', a: 'We design and fabricate shell and tube heat exchangers, finned tube (air-cooled) exchangers, coils and custom exchangers built for a specific process duty.' },
      { q: 'Do you retube and overhaul existing heat exchangers?', a: 'Yes. We retube, replace tube bundles, repair shells and channels, and hydro-test exchangers after overhauling.' },
      { q: 'Which materials do you use?', a: 'We use carbon steel, stainless steel 304 and 316L, copper and copper alloys, chosen for the fluids, temperature, pressure and corrosion risk.' },
      { q: 'What do you need to size a heat exchanger?', a: 'We need the hot and cold fluids, their flow rates, inlet and outlet temperatures, allowable pressure drop, design pressure and any space limits.' },
      { q: 'Do you deliver heat exchangers across Pakistan?', a: 'Yes. We deliver and install across Pakistan from our facilities in Karachi, Faisalabad and Lahore.' },
    ],
    related: ['oil-coolers-air-coolers', 'condenser-evaporator-coils', 'industrial-fabrication'],
    posts: ['shell-and-tube-vs-plate-heat-exchangers', 'choosing-an-industrial-oil-cooler'],
  },
  hvac: {
    name: 'HVAC Solutions',
    serviceType: 'Industrial and commercial HVAC design, supply and installation',
    title: 'Industrial HVAC Solutions in Pakistan | Maxim Thermal',
    description: 'HVAC systems for industrial and commercial facilities in Pakistan: AHU coils, ducting, ventilation and cooling designed around the building. Request a quote.',
    industries: ['Factories and process plants', 'Pharmaceutical clean areas', 'Hospitals', 'Warehouses', 'Commercial buildings', 'Food processing'],
    materials: 'We supply copper-tube aluminium-fin and copper-fin coils, galvanised steel ducting, and air handling equipment chosen for the space and air quality the facility needs.',
    types: [
      { h: "Air handling unit coils", p: "Cooling and heating coils for new and existing AHUs, made to the original size and connection positions." },
      { h: "Ventilation and extraction", p: "Fresh air and exhaust systems for factories, kitchens, plant rooms and warehouses." },
      { h: "Ducting", p: "Galvanised steel ducting fabricated and installed to drawings or site measurements." },
      { h: "Process area cooling", p: "Cooling for production areas where machines and people add heavy heat loads." },
    ],
    maintenance: [
      'Change or clean filters on schedule; dirty filters cut airflow and coil capacity.',
      'Clean coils and drain pans to keep capacity and prevent bacterial growth.',
      'Check fan belts, bearings and motor current.',
      'Inspect ducts for leaks, especially on the supply side.',
      'Re-balance airflow after any change to the building layout.',
    ],
    why: 'We size HVAC around the real heat loads and use of the building, and we manufacture coils in-house, so replacements and spares are not tied to one equipment brand.',
    faqs: [
      { q: 'Do you design HVAC systems for factories?', a: 'Yes. We design, supply and install HVAC and ventilation for factories, process areas, warehouses and commercial buildings.' },
      { q: 'Can you replace the coils in an existing AHU?', a: 'Yes. We manufacture replacement cooling and heating coils to fit existing air handling units and install them on site.' },
      { q: 'What information do you need for an HVAC quote?', a: 'Send the floor area, use of the space, number of people and machines, the temperature and humidity you need, and drawings if you have them.' },
      { q: 'Do you provide HVAC maintenance?', a: 'Yes. We service coils, fans and ducting, and repair or replace components when needed.' },
      { q: 'Do you work outside Karachi?', a: 'Yes. We take HVAC projects across Pakistan.' },
    ],
    related: ['condenser-evaporator-coils', 'industrial-fabrication', 'heat-exchanger'],
    posts: ['shell-and-tube-vs-plate-heat-exchangers'],
  },
  'oil-coolers-air-coolers': {
    name: 'Oil, Air & Fuel Coolers',
    serviceType: 'Oil cooler, air cooler, aftercooler and fuel cooler manufacturing and repair',
    title: 'Oil, Air & Fuel Coolers in Pakistan | Maxim Thermal',
    description: 'Oil coolers, aftercoolers and fuel coolers for compressors, engines, hydraulics and gearboxes. Manufacturing, repair and replacement across Pakistan.',
    industries: ['Air compressors (Atlas Copco, CompAir, Ingersoll Rand, Kaeser, BOGE)', 'Generators and engines', 'Hydraulic systems', 'Gearboxes and turbines', 'Plastics and textile machinery'],
    materials: 'Coolers are built with copper or stainless tubes and aluminium or copper fins (air-cooled), or as shell and tube units (water-cooled), matched to the oil, pressure and cooling medium.',
    types: [
      { h: "Compressor oil coolers and aftercoolers", p: "Combined and separate cooler blocks for screw compressors, matched to the original connections and capacity." },
      { h: "Hydraulic oil coolers", p: "Air-cooled and water-cooled coolers for presses, injection moulding machines and mobile hydraulics." },
      { h: "Engine oil and fuel coolers", p: "Coolers for generator and heavy equipment engines, often mounted in the same frame as the radiator." },
      { h: "Gearbox and turbine lube oil coolers", p: "Shell and tube coolers for lubrication systems that need steady oil temperature." },
    ],
    maintenance: [
      'Keep the air side clean; compressor coolers clog quickly with dust and oil mist.',
      'Monitor oil outlet temperature; a steady rise points to fouling or a failing fan.',
      'Check for oil in the cooling water, or water in the oil, on water-cooled units.',
      'Pressure-test coolers at overhaul.',
      'Replace damaged fins and mounts before vibration cracks the tubes.',
    ],
    why: 'We build coolers to match original equipment connections and capacity, and we can repair many coolers that others would replace.',
    faqs: [
      { q: 'Do you make oil coolers for air compressors?', a: 'Yes. We make and repair oil coolers and aftercoolers for compressors from brands such as Atlas Copco, CompAir, Ingersoll Rand, Kaeser and BOGE.' },
      { q: 'What does an aftercooler do?', a: 'An aftercooler cools compressed air after the compressor so moisture condenses and can be drained, protecting the air system and equipment downstream.' },
      { q: 'Air-cooled or water-cooled oil cooler: which should I use?', a: 'Use air-cooled when there is no reliable cooling water or the site is remote. Use water-cooled when cooling water is available and space is tight or heat loads are high.' },
      { q: 'Can a leaking oil cooler be repaired?', a: 'Often yes. Leaking tubes can be plugged or replaced and the cooler pressure-tested. Badly corroded cores are better replaced.' },
      { q: 'What do you need to size an oil cooler?', a: 'Send the oil type, flow rate, inlet and target outlet temperatures, the cooling medium and the available space or the existing cooler model.' },
    ],
    related: ['heat-exchanger', 'industrial-radiators', 'heavy-machinery'],
    posts: ['choosing-an-industrial-oil-cooler', 'shell-and-tube-vs-plate-heat-exchangers'],
  },
  'condenser-evaporator-coils': {
    name: 'Condenser & Evaporator Coils',
    serviceType: 'Condenser coil and evaporator coil manufacturing and replacement',
    title: 'Condenser & Evaporator Coils in Pakistan | Maxim Thermal',
    description: 'Condenser and evaporator coils built to size for AHUs, chillers, cold rooms and process cooling. Copper and aluminium coils made in Pakistan. Get a quote.',
    industries: ['HVAC and air handling units', 'Chillers', 'Cold storage', 'Process cooling', 'Pharmaceuticals', 'Food processing'],
    materials: 'Coils use copper tubes with aluminium or copper fins, with copper headers and galvanised or stainless casings. Coatings are available for corrosive or coastal sites.',
    types: [
      { h: "Condenser coils", p: "Air-cooled condenser coils for chillers, package units and refrigeration systems." },
      { h: "Evaporator and cooling coils", p: "Direct-expansion and chilled water coils for AHUs, fan coil units and cold rooms." },
      { h: "Heating coils", p: "Steam and hot water coils for air heating and drying." },
      { h: "Replacement coils", p: "Coils built to the exact size, rows, fin spacing and connections of an existing unit." },
    ],
    maintenance: [
      'Clean coil faces regularly; dirty condenser coils raise head pressure and power use.',
      'Keep drain pans and drains clear on evaporator coils.',
      'Straighten bent fins to restore airflow.',
      'Check for oil stains on the coil, which can show a refrigerant leak.',
      'Use coated coils near the coast or in corrosive plant air.',
    ],
    why: 'We build coils to the exact size, rows and connections you need, so a replacement fits the existing unit without rework.',
    faqs: [
      { q: 'What is the difference between a condenser coil and an evaporator coil?', a: 'A condenser coil rejects heat from the refrigerant to the air or water outside. An evaporator coil absorbs heat from the space or process to cool it.' },
      { q: 'Can you make a replacement coil for my existing unit?', a: 'Yes. We build replacement coils to the dimensions, rows, fin spacing and connections of the existing coil.' },
      { q: 'Copper or aluminium fins?', a: 'Aluminium fins are common and cost-effective. Copper fins resist corrosion better and suit coastal or chemical environments.' },
      { q: 'Do you make steam and hot water coils too?', a: 'Yes. We make heating coils for steam and hot water as well as cooling coils.' },
      { q: 'Can coils be repaired instead of replaced?', a: 'Small leaks and bent fins can often be repaired. Coils with widespread corrosion, many leaks or blocked tubes are better replaced with a new coil built to the same size.' },
      { q: 'What information do you need for a coil quote?', a: 'Send the coil size, number of rows, fin spacing, tube size, connection positions, refrigerant or fluid, and the duty if known.' },
    ],
    related: ['hvac', 'heat-exchanger', 'industrial-fabrication'],
    posts: ['shell-and-tube-vs-plate-heat-exchangers'],
  },
  'industrial-fabrication': {
    name: 'Industrial Fabrication',
    serviceType: 'Industrial steel fabrication and custom engineering',
    title: 'Industrial Fabrication Services in Pakistan | Maxim Thermal',
    description: 'Industrial fabrication in Pakistan: structural steel, tanks, ducting, skids, frames and custom equipment, built in our Karachi, Faisalabad and Lahore workshops.',
    industries: ['Power and utilities', 'Oil & gas', 'Textile', 'Cement', 'Food and beverage', 'Pharmaceuticals'],
    materials: 'We fabricate in mild steel, stainless steel and aluminium, with cutting, rolling, welding and finishing done in-house.',
    types: [
      { h: "Structural steel", p: "Frames, platforms, ladders, pipe racks and supports for plant and equipment." },
      { h: "Tanks and vessels", p: "Storage and process tanks in mild steel and stainless steel." },
      { h: "Skids and equipment frames", p: "Base frames and skids for pumps, coolers, radiators and generator sets." },
      { h: "Ducting and enclosures", p: "Ducting, hoods, guards and enclosures made to drawings or site measurements." },
    ],
    maintenance: [
      'Inspect welds and supports for cracks, especially on vibrating equipment.',
      'Keep coatings intact; touch up damaged paint before rust spreads.',
      'Check bolted joints and anchors after the first months of operation.',
      'Drain and inspect tanks at planned shutdowns.',
    ],
    why: 'Our fabrication shops already build radiators and heat exchangers, so we bring the same welding, testing and fit-up discipline to frames, skids, tanks and custom equipment.',
    faqs: [
      { q: 'What do you fabricate?', a: 'We fabricate structural steel, frames, skids, tanks, ducting, platforms, radiator frames and custom equipment to drawings or from site measurements.' },
      { q: 'Can you work from our drawings?', a: 'Yes. We fabricate to your drawings, or prepare fabrication drawings from your requirements and site measurements.' },
      { q: 'Do you install on site?', a: 'Yes. We deliver and install fabricated equipment on site across Pakistan.' },
      { q: 'Which materials do you work with?', a: 'We work with mild steel, stainless steel and aluminium.' },
      { q: 'Do you fabricate frames for radiators and coolers?', a: 'Yes. We fabricate base frames, fan supports and skids for radiators, coolers, pumps and generator sets, and we build complete remote radiator structures.' },
      { q: 'Do you take on small jobs as well as large projects?', a: 'Yes. We handle single items such as a frame or tank as well as larger fabrication packages for plant projects.' },
      { q: 'Where are your workshops?', a: 'We have a workshop in Korangi, Karachi, a factory in Faisalabad and a workshop in Lahore.' },
    ],
    related: ['heat-exchanger', 'hvac', 'industrial-radiators'],
    posts: ['remote-radiators-when-and-why'],
  },
};

export const homeFaqs: Faq[] = [
  { q: 'What is the difference between a radiator and a heat exchanger?', a: 'A radiator is a type of heat exchanger that cools a liquid, usually engine coolant, by blowing air across finned tubes. "Heat exchanger" is the broader term and often means liquid-to-liquid units such as shell and tube exchangers.' },
  { q: 'Do you manufacture custom radiators for generators?', a: 'Yes. We design and build custom engine-mounted and remote radiators for diesel and gas generators, sized to the engine heat load and the site ambient temperature.' },
  { q: 'Do you provide radiator repair and retubing in Pakistan?', a: 'Yes. We repair, retube and recore industrial, heavy machinery and automotive radiators, and retube heat exchangers, from our Karachi, Faisalabad and Lahore facilities.' },
  { q: 'Which industries do you serve?', a: 'We serve power generation, oil & gas, textile, cement, pharmaceuticals, food and beverage, construction and mining, hospitals and commercial buildings.' },
  { q: 'How long does manufacturing take?', a: 'It depends on the size, materials and design of the unit. We confirm a delivery date with every quotation, and urgent repairs are prioritised.' },
  { q: 'Do you deliver across Pakistan?', a: 'Yes. We supply, install and commission equipment across Pakistan.' },
  { q: 'What do I need to send for a quote?', a: 'Send the equipment make and model, the duty or size, photos of the existing unit if you have one, and your location. You can use the quote form or WhatsApp +92 331 2448064.' },
];
