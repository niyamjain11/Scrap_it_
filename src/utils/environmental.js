/**
 * Environmental impact and logistics vehicle-sizing helpers for SCRAPIT.
 * Thresholds mirror VehicleRecommendationBadge.jsx and citizen impact stats.
 */

const KG_CO2_PER_TREE_YEAR = 21;

/**
 * Estimate mature trees equivalent for a given mass of CO2 avoided (kg/year).
 * @param {number} co2SavedKg - Kilograms of CO2 equivalent avoided.
 * @returns {number} Estimated annual tree equivalents rounded to 2 decimal places.
 */
export function calculateTreesEquivalent(co2SavedKg) {
  if (typeof co2SavedKg !== 'number' || !Number.isFinite(co2SavedKg) || co2SavedKg <= 0) {
    return 0;
  }
  return Number((co2SavedKg / KG_CO2_PER_TREE_YEAR).toFixed(2));
}

/**
 * Compute total landfill mass diverted from a list of items with numeric weights.
 * @param {Array<{ weightKg?: number }>} items - Collection items with weightKg field.
 * @returns {number} Total diverted weight in kilograms rounded to 2 decimal places.
 */
export function calculateLandfillDiverted(items) {
  if (!Array.isArray(items) || items.length === 0) return 0;
  const total = items.reduce((sum, item) => {
    const wt = item && typeof item.weightKg === 'number' && Number.isFinite(item.weightKg)
      ? item.weightKg
      : 0;
    return wt > 0 ? sum + wt : sum;
  }, 0);
  return Number(total.toFixed(2));
}

/**
 * Recommend an appropriate collection vehicle based on estimated scrap weight.
 * Thresholds match VehicleRecommendationBadge:
 *   <= 15 kg -> cycle
 *   > 15 kg and <= 80 kg -> eloader
 *   > 80 kg -> truck
 * @param {number} weightKg - Estimated pickup weight in kilograms.
 * @returns {{ vehicleType: string, label: string, payload: string }} Recommendation details.
 */
export function estimateVehicleByWeight(weightKg) {
  const safeWeight = typeof weightKg === 'number' && Number.isFinite(weightKg) && weightKg > 0
    ? weightKg
    : 0;

  if (safeWeight > 80) {
    return {
      vehicleType: 'truck',
      label: 'Mini Truck / Tempo',
      payload: 'Payload: 150 - 500 kg',
    };
  }
  if (safeWeight > 15) {
    return {
      vehicleType: 'eloader',
      label: '3-Wheeler E-Loader',
      payload: 'Payload: 30 - 100 kg',
    };
  }
  return {
    vehicleType: 'cycle',
    label: 'Bicycle / 2-Wheeler',
    payload: 'Payload: Up to 15 kg',
  };
}
