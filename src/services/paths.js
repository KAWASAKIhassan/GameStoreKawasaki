const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');

export function routeUrl(path) {
  const route = path.startsWith('/') ? path : `/${path}`;
  return `${basePath}${route}`;
}

export function assetUrl(path) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}

export function currentRoute(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (basePath && path === basePath) return '/';
  if (basePath && path.startsWith(`${basePath}/`)) return path.slice(basePath.length) || '/';
  return path;
}
