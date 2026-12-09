// Lyric Chapel — site-side config for the songwriting door.
//
// The door's path token is a routing value, not a credential: it ships
// in the page by construction. The real fences live at the door —
// closed schema, fixed prompt, rate limits, Origin allowlist, and
// Turnstile verification (see ~/workspace/integrations/dlyw-chapel/).
// Contract: ~/workspace/content/cc3po/dlyw-chapel-example/INTEGRATION-SPEC.md
export const CHAPEL_DOOR_URL = 'https://hooks.cc3po.com/dlyw-chapel/c23d4ec94e7075d37087391573ef09c1dbe726aca44fb4e2/generate';
export const TURNSTILE_SITE_KEY = '0x4AAAAAAGoV6jeVuWKIWX0C';
