(() => {
  const { countries: source, cities } = window.BitacoraGeography;
  const regionNames = new Intl.DisplayNames(['es'], { type: 'region', fallback: 'none' });
  const normalize = value => String(value ?? '').trim().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const x = longitude => longitude + 180;
  const y = latitude => 90 - latitude;
  const countries = source.map(([code, name, continent, aliases, rings]) => ({
    code, name, continent, aliases, rings,
  }));
  const codes = new Set(countries.map(country => country.code));
  for (const code of Object.keys(cities)) {
    if (!codes.has(code)) {
      countries.push({ code, name: regionNames.of(code) ?? code, aliases: [], rings: [] });
    }
  }
  countries.sort((a, b) => a.name.localeCompare(b.name, 'es'));
  const countryIndex = new Map();
  for (const country of countries) {
    for (const value of [country.code, country.name, ...country.aliases]) {
      countryIndex.set(normalize(value), country);
    }
  }

  function decodeRing(encoded) {
    const ring = [];
    let number = 0, shift = 0;
    const coordinates = [0, 0];
    for (const byte of atob(encoded)) {
      const char = byte.charCodeAt(0);
      number |= (char & 127) << shift;
      if (char & 128) {
        shift += 7;
        continue;
      }
      const axis = ring.length % 2;
      coordinates[axis] += (number >>> 1) ^ -(number & 1);
      ring.push(coordinates[axis] / 1000);
      number = 0;
      shift = 0;
    }
    return ring;
  }

  function longitudeSpan(ring) {
    let west = Infinity, east = -Infinity;
    for (let i = 0; i < ring.length; i += 2) {
      west = Math.min(west, ring[i]);
      east = Math.max(east, ring[i]);
    }
    return [west, east];
  }

  function unwrapRing(ring) {
    const points = ring.slice();
    for (let i = 2; i < points.length; i += 2) {
      points[i] += 360 * Math.round((points[i - 2] - points[i]) / 360);
    }
    const start = points[0];
    const end = start + 360 * Math.round((points[points.length - 2] - start) / 360);
    if (end !== start) {
      // Un anillo que rodea un polo cierra por el polo a ambos lados del mapa.
      const pole = points[1] < 0 ? -90 : 90;
      points.push(end, points[1], end, pole, start, pole);
    }
    return points;
  }

  function shiftRing(ring, longitudeOffset) {
    return longitudeOffset ? ring.map((value, axis) => axis % 2 ? value : value + longitudeOffset) : ring;
  }

  function polygonCopies(encoded) {
    const [outer, ...holes] = encoded.map(decodeRing)
      .filter(ring => ring.some((value, index) => index % 2 === 1 && value !== ring[1]))
      .map(unwrapRing);
    if (!outer) return [];
    const [west, east] = longitudeSpan(outer);
    const aligned = holes.map(hole => {
      const [left, right] = longitudeSpan(hole);
      return shiftRing(hole, 360 * Math.round((west + east - left - right) / 720));
    });
    const first = Math.floor((-180 - east) / 360) + 1;
    const last = Math.ceil((180 - west) / 360) - 1;
    const copies = [];
    for (let i = first; i <= last; i++) {
      copies.push([outer, ...aligned].map(ring => shiftRing(ring, i * 360)));
    }
    return copies;
  }

  function ringPath(ring, bounds) {
    const points = [];
    for (let i = 0; i < ring.length; i += 2) {
      const px = x(ring[i]), py = y(ring[i + 1]);
      bounds[0] = Math.min(bounds[0], px);
      bounds[1] = Math.min(bounds[1], py);
      bounds[2] = Math.max(bounds[2], px);
      bounds[3] = Math.max(bounds[3], py);
      points.push(`${+px.toFixed(3)} ${+py.toFixed(3)}`);
    }
    return `M${points.join('L')}Z`;
  }

  function inRing(longitude, latitude, ring) {
    let inside = false;
    for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) {
      const ax = ring[i], ay = ring[i + 1], bx = ring[j], by = ring[j + 1];
      if ((ay > latitude) !== (by > latitude)
          && longitude < (bx - ax) * (latitude - ay) / (by - ay) + ax) inside = !inside;
    }
    return inside;
  }

  let shapes;
  function getShapes() {
    if (shapes) return shapes;
    shapes = countries.filter(country => country.rings.length).map(country => {
      const polygons = country.rings.flatMap(polygonCopies);
      const bounds = [Infinity, Infinity, -Infinity, -Infinity];
      const path = polygons.flatMap(polygon => polygon.map(ring => ringPath(ring, bounds))).join('');
      bounds[0] = Math.max(0, bounds[0]);
      bounds[2] = Math.min(360, bounds[2]);
      return { country, polygons, bounds, path };
    });
    return shapes;
  }

  function countryAt(longitude, latitude) {
    const px = x(longitude), py = y(latitude);
    return getShapes().find(({ bounds: [left, top, right, bottom], polygons }) =>
      px >= left && px <= right && py >= top && py <= bottom
      && polygons.some(([outer, ...holes]) =>
        inRing(longitude, latitude, outer) && !holes.some(hole => inRing(longitude, latitude, hole)),
      ),
    )?.country;
  }

  window.BitacoraGeo = {
    x, y, width: 360, height: 180, countries, normalize, getShapes, countryAt,
    country: value => countryIndex.get(normalize(value)),
    cities: code => cities[code] ?? [],
  };
})();
