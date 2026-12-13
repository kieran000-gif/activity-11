// TODO 3: Turn GPS points into a distance in metres.
//
// Outcome: haversine(a, b) returns the great-circle distance in metres between two
//          { latitude, longitude } points, given in degrees. routeDistance(points) returns the sum of
//          the distances between each point and the next, and 0 when there are fewer than two points.
// Verify:  3.1390 and 3.1400 at longitude 101.6869 are about 111 m apart. Predict, then run both
//          and write the two numbers in your Notes doc. Swap latitude and longitude and see what breaks.
// Reflect (in your Notes doc): why is straight-line maths on degrees wrong for distance on a sphere?
//
// Your code below ↓
export function haversine(a, b) {
  const R = 6371000;
  const toRad = (degrees) => degrees * Math.PI / 180;

  const lat1 = toRad(a.latitude);
  const lat2 = toRad(b.latitude);
  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);

  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) *
    Math.sin(dLon / 2) ** 2;

  return 2 * R * Math.asin(Math.sqrt(h));
}

export function routeDistance(points) {
  let total = 0;

  for (let i = 0; i < points.length - 1; i++) {
    total += haversine(points[i], points[i + 1]);
  }

  return total;
}
