import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/lib/products";

const BASE_URL = "https://northengineering.my";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/products",
    "/capabilities",
    "/rfq",
    "/contact",
    "/pay",
    "/privacy-policy",
    "/anglershub/privacy-policy",
    "/anglershub/terms-of-service",
    "/anglershub/delete-account",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date("2026-12-04"),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : route.startsWith("/anglershub") ? 0.3 : 0.8,
  }));

  const productRoutes = PRODUCTS.map((product) => ({
    url: `${BASE_URL}/products/${product.slug}`,
    lastModified: new Date("2026-12-04"),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...productRoutes];
}
