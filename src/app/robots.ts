import type { MetadataRoute } from "next";

/** O site é para quem recebe o link: nenhum buscador indexa nada. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
