type LoaderArgs = { src: string; width: number; quality?: number };

/** Adds resize/format settings just before the version part of a Cloudinary URL. */
export default function cloudinaryLoader({ src, width, quality }: LoaderArgs) {
  const settings = `f_auto,q_${quality ?? "auto"},c_limit,w_${width}`;
  return src.replace(/\/(v\d+\/)/, `/${settings}/$1`);
}
