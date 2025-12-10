import { createImageUrlBuilder } from "@sanity/image-url";

export const urlFor = (source: never) =>
  createImageUrlBuilder({
    projectId: "40ugi37n",
    dataset: "production",
  }).image(source);
