/** A lon/lat box mapped onto an SVG viewBox (see tools/build_maps.py). */
export interface MapFrame {
  lon0: number;
  lon1: number;
  lat0: number;
  lat1: number;
  /** cos(mid latitude) */
  k: number;
  /** SVG units per (scaled) degree */
  scale: number;
  width: number;
  height: number;
}

/** Project lon/lat into the frame's SVG coordinates. */
export function project(frame: MapFrame, lon: number, lat: number): [number, number] {
  return [(lon - frame.lon0) * frame.k * frame.scale, (frame.lat1 - lat) * frame.scale];
}
