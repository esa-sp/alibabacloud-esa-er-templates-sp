import type { ImageProps } from "next/image";
import { getImageProps } from "next/image";

const RAW_IMG_STYLE = { width: "auto", height: "auto", maxWidth: "none" } as const;

export function ExactNextImage({ id, style, ...imageOptions }: ImageProps & { id?: string }) {
  const {
    props: { srcSet, src, style: nextStyle, ...imgProps },
  } = getImageProps(imageOptions);
  // Use the 1x candidate from Next.js srcSet without srcSet so high-DPR screens
  // request the exact target width (w=64 / w=256 / w=640) and render at 1:1 pixels.
  const exactSrc = srcSet?.split(",")[0]?.trim().split(/\s+/)[0] || src;

  return (
    <img
      {...imgProps}
      id={id}
      src={exactSrc}
      style={{ ...nextStyle, ...RAW_IMG_STYLE, ...style }}
    />
  );
}
