import { BrandImage, brandImageAlt, brandImageContentType, brandImageSize } from "./lib/brandImage";

export const alt = brandImageAlt;
export const size = brandImageSize;
export const contentType = brandImageContentType;

export default function OpenGraphImage() {
  return BrandImage();
}
