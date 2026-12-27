import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { defaultSeo, seoRoutes } from "../config/seo";

function setMeta(name, content, property = false) {
  const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(property ? "property" : "name", name);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

export default function PageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = seoRoutes[pathname] || defaultSeo;
    document.title = seo.title;
    setMeta("description", seo.description);
    setMeta("og:title", seo.title, true);
    setMeta("og:description", seo.description, true);
    setMeta("og:type", "website", true);
    setMeta("twitter:card", "summary");
    setMeta("twitter:title", seo.title);
    setMeta("twitter:description", seo.description);

    const siteUrl = import.meta.env.VITE_SITE_URL?.replace(/\/+$/, "");
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (siteUrl) {
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.setAttribute("rel", "canonical");
        document.head.appendChild(canonical);
      }
      canonical.setAttribute("href", `${siteUrl}${pathname}`);
      setMeta("og:url", `${siteUrl}${pathname}`, true);
    } else if (canonical) {
      canonical.remove();
    }
  }, [pathname]);

  return null;
}
