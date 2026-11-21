/**
 * Images the 3D scene needs, so they can be requested before its code
 * arrives. This file imports nothing (no three.js): SceneCanvas starts the
 * earth mask from the page's own bundle while the scene's chunks download,
 * and particleShapes then gets that same request instead of a second one.
 */
export const EARTH_MASK_URL = "/textures/earth-mask.png";

const images = new Map<string, Promise<HTMLImageElement>>();

/** Loads and decodes an image once per page; later calls share the result. */
export function loadImage(url: string): Promise<HTMLImageElement> {
  let image = images.get(url);
  if (!image) {
    const img = new Image();
    img.src = url;
    image = img.decode().then(() => img);
    // After a failure the next call starts a new request.
    image.catch(() => images.delete(url));
    images.set(url, image);
  }
  return image;
}
