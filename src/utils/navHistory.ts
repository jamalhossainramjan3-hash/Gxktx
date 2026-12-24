interface NavLayer {
  id: number;
  onPop: () => void;
}

let nextId = 1;
const layers: NavLayer[] = [];
let suppressNextPop = 0;
let suppressTimer: number | null = null;
let listenerAttached = false;
let fallbackHashHandler: (() => void) | null = null;

function ensureListener() {
  if (listenerAttached || typeof window === 'undefined') return;
  listenerAttached = true;

  window.addEventListener('popstate', () => {
    if (suppressNextPop > 0) {
      suppressNextPop -= 1;
      return;
    }

    const top = layers.pop();
    if (top) {
      try {
        top.onPop();
      } catch {
        // Keep stack resilient even if a handler throws during unmount.
      }
      return;
    }

    if (fallbackHashHandler) {
      try {
        fallbackHashHandler();
      } catch {
        // Ignore fallback error.
      }
    }
  });
}

function scheduleSuppressReset() {
  if (typeof window === 'undefined') return;
  if (suppressTimer !== null) {
    window.clearTimeout(suppressTimer);
  }
  suppressTimer = window.setTimeout(() => {
    suppressNextPop = 0;
    suppressTimer = null;
  }, 800);
}

export function setOnExternalHashChange(handler: (() => void) | null): void {
  ensureListener();
  fallbackHashHandler = handler;
}

export function pushNavLayer(onPop: () => void, hash?: string): number {
  ensureListener();
  const id = nextId++;
  layers.push({ id, onPop });

  if (typeof window !== 'undefined') {
    try {
      const targetUrl =
        hash !== undefined
          ? `${window.location.pathname}${window.location.search}${hash}`
          : `${window.location.pathname}${window.location.search}${window.location.hash}`;
      window.history.pushState({ ...(window.history.state || {}), __ibaNavId: id }, '', targetUrl);
    } catch {
      // Some sandboxed iframes restrict history.pushState; in-memory stack still works.
    }
  }

  return id;
}

export function popNavLayer(id?: number): void {
  ensureListener();
  if (layers.length === 0) return;

  let removed: NavLayer | undefined;
  if (id === undefined) {
    removed = layers.pop();
  } else {
    const idx = layers.findIndex((layer) => layer.id === id);
    if (idx === -1) return;
    removed = layers.splice(idx, 1)[0];
  }

  if (removed && typeof window !== 'undefined') {
    try {
      const state = window.history.state as { __ibaNavId?: number } | null;
      if (state && state.__ibaNavId === removed.id) {
        suppressNextPop += 1;
        scheduleSuppressReset();
        window.history.back();
      }
    } catch {
      suppressNextPop = Math.max(0, suppressNextPop - 1);
    }
  }
}

export function dropNavLayer(id: number): void {
  const idx = layers.findIndex((layer) => layer.id === id);
  if (idx !== -1) {
    layers.splice(idx, 1);
  }
}

export function dropNavLayers(ids: number[]): void {
  if (ids.length === 0) return;
  const set = new Set(ids);
  for (let i = layers.length - 1; i >= 0; i--) {
    if (set.has(layers[i].id)) {
      layers.splice(i, 1);
    }
  }
}

export function clearAllNavLayers(replaceHash = ''): void {
  layers.length = 0;
  suppressNextPop = 0;
  if (suppressTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(suppressTimer);
    suppressTimer = null;
  }
  if (typeof window !== 'undefined') {
    try {
      const nextUrl = `${window.location.pathname}${window.location.search}${replaceHash}`;
      window.history.replaceState({ __ibaNavRoot: true }, '', nextUrl);
    } catch {
      // Ignore restricted history APIs.
    }
  }
}

export function replaceCurrentHash(hash: string): void {
  if (typeof window === 'undefined') return;
  try {
    const nextUrl = `${window.location.pathname}${window.location.search}${hash}`;
    window.history.replaceState(window.history.state, '', nextUrl);
  } catch {
    // Ignore restricted history APIs.
  }
}
