// Global Cloud Synchronization for Inauguration State
// Ensures that when MLA Umesh Kumar or Party Admin clicks "Make Public Live",
// the website opens globally for EVERY citizen and visitor on ALL devices across the world.

const CLOUD_ENDPOINTS = [
  'https://api.restful-api.dev/objects/ff808181a2289a8e01a22a8cefa320a6',
  'https://api.restful-api.dev/objects/ff808181a2289a8e01a22a8dd2ac20b5'
];

/**
 * Checks the global cloud inauguration state
 * Returns true if globally live, false if locked behind curtain, or null if offline
 */
export async function fetchGlobalInaugurationState() {
  for (const endpoint of CLOUD_ENDPOINTS) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);
      const res = await fetch(endpoint, { signal: controller.signal });
      clearTimeout(timeoutId);
      if (res.ok) {
        const data = await res.json();
        if (data && data.data && typeof data.data.inaugurated === 'boolean') {
          return data.data.inaugurated;
        }
      }
    } catch (err) {
      // Continue to next redundant endpoint
    }
  }
  return null;
}

/**
 * Updates the global cloud inauguration state for all devices globally
 */
export async function updateGlobalInaugurationState(isLive) {
  const promises = CLOUD_ENDPOINTS.map(endpoint => 
    fetch(endpoint, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'jnp_inauguration_state',
        data: {
          inaugurated: Boolean(isLive),
          updatedAt: new Date().toISOString()
        }
      })
    }).catch(() => {})
  );

  await Promise.allSettled(promises);
}
