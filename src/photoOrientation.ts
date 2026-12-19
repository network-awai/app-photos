// Orientation parity with the preserved app-shashin CLJK model and photos_orient
// guest: EXIF orientations 5-8 swap the displayed width and height. The React
// layer only renders the result; the CLJK source remains in place for follow-up
// retirement.
export const ROTATED_ORIENTATIONS = new Set([5, 6, 7, 8]);

export function displayedDimensions(input: { width?: unknown; height?: unknown; orientation?: unknown }): [number, number] | undefined {
  const width = Number(input.width);
  const height = Number(input.height);
  if (!Number.isFinite(width) || !Number.isFinite(height)) return undefined;
  return ROTATED_ORIENTATIONS.has(Number(input.orientation)) ? [height, width] : [width, height];
}
