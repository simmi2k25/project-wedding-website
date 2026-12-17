import type { MetadataRoute } from "next";
import { publicEnv } from "@/lib/env";

const paths = ["", "/explore", "/how-it-works", "/pricing", "/faq", "/about"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${publicEnv.NEXT_PUBLIC_APP_URL}${path}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));
}
