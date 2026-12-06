import { getImageProps, type StaticImageData } from "next/image";

export function buildOptimizedBackgroundImage(image: StaticImageData): string {
  const {
    props: { src, srcSet },
  } = getImageProps({
    alt: "",
    src: image,
    width: image.width,
    height: image.height,
  });

  if (!srcSet) {
    return `url("${src}")`;
  }

  const entries = srcSet
    .split(", ")
    .map((entry) => {
      const [url, descriptor] = entry.split(" ");
      if (!url || !descriptor || !descriptor.endsWith("x")) {
        return null;
      }
      return `url("${url}") ${descriptor}`;
    })
    .filter((entry): entry is string => entry !== null);

  if (entries.length === 0) {
    return `url("${src}")`;
  }

  return `image-set(${entries.join(", ")})`;
}
