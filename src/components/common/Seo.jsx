import Head from "next/head";
import { SITE } from "@/src/data/site";

export default function Seo({ title, description = SITE.description, path = "/", image = "/images/og-image.jpg", noindex = false, jsonLd }) {
  const fullTitle = title ? `${title} | ${SITE.name}` : `${SITE.name} | Software Development & Digital Solutions`;
  const url = `${SITE.url}${path === "/" ? "" : path}`;
  const img = image.startsWith("http") ? image : `${SITE.url}${image}`;
  return (
    <Head>
      <title>{fullTitle}</title>
      <meta key="desc" name="description" content={description} />
      <link key="canonical" rel="canonical" href={url} />
      {noindex && <meta key="robots" name="robots" content="noindex,nofollow" />}
      <meta key="og:type" property="og:type" content="website" />
      <meta key="og:site" property="og:site_name" content={SITE.name} />
      <meta key="og:title" property="og:title" content={fullTitle} />
      <meta key="og:desc" property="og:description" content={description} />
      <meta key="og:url" property="og:url" content={url} />
      <meta key="og:image" property="og:image" content={img} />
      <meta key="twitter:card" name="twitter:card" content="summary_large_image" />
      <meta key="twitter:title" name="twitter:title" content={fullTitle} />
      <meta key="twitter:desc" name="twitter:description" content={description} />
      <meta key="twitter:image" name="twitter:image" content={img} />
      {jsonLd && (
        <script
          key="jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
    </Head>
  );
}
