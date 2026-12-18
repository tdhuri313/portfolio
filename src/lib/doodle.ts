/* Doodle pad geometry. Points are in sheet units: the sheet is always 1000 wide, at any screen size. */

export const SHEET_UNITS = 1000;

export type Point = { x: number; y: number };

const xy = ({ x, y }: Point) => `${x.toFixed(1)} ${y.toFixed(1)}`;

/**
 * Points → a smooth SVG path. Each point becomes the control of a quadratic curve that ends
 * halfway to the next point, so fast strokes come out round instead of as joined straight lines.
 */
export function strokePath(points: readonly Point[]): string {
  if (points.length === 0) return "";
  // a tap is a near-zero line; the round line cap makes it a dot
  if (points.length === 1) return `M${xy(points[0])}h.01`;

  let path = `M${xy(points[0])}`;
  for (let i = 1; i < points.length - 1; i++) {
    const mid = { x: (points[i].x + points[i + 1].x) / 2, y: (points[i].y + points[i + 1].y) / 2 };
    path += `Q${xy(points[i])} ${xy(mid)}`;
  }
  return `${path}L${xy(points[points.length - 1])}`;
}
