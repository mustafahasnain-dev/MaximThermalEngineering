/**
 * Indicative waste heat recovery model (sensible heat only).
 *
 *   Q [kW] = ṁ_gas [kg/s] × cp_gas [kJ/kg·K] × (T_in − T_out) [K]
 *   ṁ_water [kg/s] = Q / (cp_water × (T_w,out − T_w,in))
 *
 * Assumptions (shown to users on the page):
 *  - cp of exhaust gas taken as constant 1.05 kJ/kg·K
 *  - exhaust cooled to 120 °C (typical lower limit to stay above acid dew point)
 *  - water heated 30 → 90 °C, cp 4.186 kJ/kg·K, density ≈ 1000 kg/m³
 *  - no heat losses; 8,000 operating hours per year
 * Output is illustrative, not a design or performance guarantee.
 */
export const WHR = {
  cpGas: 1.05,
  tOut: 120,
  cpWater: 4.186,
  twIn: 30,
  twOut: 90,
  hours: 8000,
  tRange: [150, 550] as const,
  mRange: [0.5, 10] as const,
};

export interface WhrResult {
  q: number; // kW
  dT: number; // K
  waterM3h: number;
  annualMWh: number;
  gasOut: number; // °C
}

export function calcWasteHeat(tIn: number, mDot: number): WhrResult {
  const dT = Math.max(0, tIn - WHR.tOut);
  const q = mDot * WHR.cpGas * dT;
  const waterKgS = q / (WHR.cpWater * (WHR.twOut - WHR.twIn));
  return {
    q,
    dT,
    waterM3h: waterKgS * 3.6,
    annualMWh: (q * WHR.hours) / 1000,
    gasOut: Math.min(tIn, WHR.tOut),
  };
}
