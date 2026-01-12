/**
 * Color utilities for heatmap visualization
 * Uses HSL color space for smooth gradient transitions
 */

import type { HeatmapColor } from '../types';

/**
 * Calculate heatmap color for a given rate value
 * @param rate - The supplier rate to calculate color for
 * @param minRate - Minimum rate in the row (green)
 * @param maxRate - Maximum rate in the row (red)
 * @returns HeatmapColor object with background and text colors
 */
export function calculateHeatmapColor(
  rate: number | null,
  minRate: number,
  maxRate: number
): HeatmapColor | null {
  // Handle null or invalid rates
  if (rate === null || rate === undefined) {
    return null;
  }

  // Handle edge case: all rates are the same
  if (minRate === maxRate) {
    return {
      backgroundColor: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)', // Yellow gradient for neutral
      textColor: '#78350f',
    };
  }

  // Calculate ratio: 0 = min (green), 1 = max (red)
  const ratio = (rate - minRate) / (maxRate - minRate);

  // Map ratio to hue: 120 (green) to 0 (red)
  // Using HSL for perceptually uniform gradient with enhanced vibrancy
  const hue = 120 - ratio * 120;
  const saturation = 90; // Increased saturation for more vibrant colors
  const lightness = 80; // Slightly darker for better color pop

  // Create gradient background for more visual appeal
  const baseColor = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
  const accentColor = `hsl(${hue}, ${saturation}%, ${lightness - 10}%)`;
  
  // Determine text color with better contrast
  let textColor = '#000000';
  if (ratio > 0.7) {
    textColor = '#7f1d1d'; // Dark red for high values
  } else if (ratio < 0.3) {
    textColor = '#14532d'; // Dark green for low values
  } else {
    textColor = '#78350f'; // Dark amber for mid values
  }

  return {
    backgroundColor: `linear-gradient(135deg, ${baseColor} 0%, ${accentColor} 100%)`,
    textColor,
  };
}

/**
 * Calculate percentage difference from estimated rate
 * @param supplierRate - The supplier's quoted rate
 * @param estimatedRate - The estimated rate
 * @returns Percentage difference as a number, or null if calculation not possible
 */
export function calculatePercentageDiff(
  supplierRate: number | null,
  estimatedRate: number
): number | null {
  if (supplierRate === null || supplierRate === undefined) {
    return null;
  }

  // Handle edge case: zero estimated rate
  if (estimatedRate === 0) {
    return null;
  }

  const diff = ((supplierRate - estimatedRate) / estimatedRate) * 100;
  return Math.round(diff * 100) / 100; // Round to 2 decimal places
}

/**
 * Format percentage difference for display
 * @param percentageDiff - The percentage difference value
 * @returns Formatted string with sign and percentage symbol
 */
export function formatPercentageDiff(percentageDiff: number | null): string {
  if (percentageDiff === null) {
    return '-';
  }

  const sign = percentageDiff >= 0 ? '+' : '';
  return `${sign}${percentageDiff.toFixed(2)}%`;
}

/**
 * Get CSS class for percentage difference styling
 * @param percentageDiff - The percentage difference value
 * @returns CSS class name
 */
export function getPercentageDiffClass(percentageDiff: number | null): string {
  if (percentageDiff === null) {
    return 'text-gray-500';
  }

  if (percentageDiff < 0) {
    return 'text-green-700 font-semibold'; // Below estimate is good
  } else if (percentageDiff > 0) {
    return 'text-red-700 font-semibold'; // Above estimate is bad
  }

  return 'text-gray-700';
}

