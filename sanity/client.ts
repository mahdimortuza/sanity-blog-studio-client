import { createClient } from "next-sanity";

export const client = createClient({
  projectId: "40ugi37n",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
});