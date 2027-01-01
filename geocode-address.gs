function geocodeAddress_(address) {
  if (!address) return null;
  var key = 'geo:' + String(address).trim();
  if (key === 'geo:') return null;

  var cache = CacheService.getScriptCache();
  var cached = cache.get(key);
  if (cached) {
    try {
      return JSON.parse(cached);
    } catch (e) {
      // Fall through to live lookup if cache entry is malformed
    }
  }

  var response = Maps.newGeocoder().geocode(address);
  if (response && response.status === 'OK' && response.results && response.results.length > 0) {
    var loc = response.results[0].geometry.location;
    cache.put(key, JSON.stringify(loc), 21600); // Cache for 6 hours
    return loc;
  }
  return null;
}

function GEOCODE_LAT(address) {
  var loc = geocodeAddress_(address);
  return loc ? loc.lat : "";
}

function GEOCODE_LNG(address) {
  var loc = geocodeAddress_(address);
  return loc ? loc.lng : "";
}
