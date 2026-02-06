import { useEffect } from "react";

type SeoProps = {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: string;
};

function upsertMeta(nameOrProp: "name" | "property", key: string, content: string) {
  const selector =
    nameOrProp === "name" ? `meta[name="${key}"]` : `meta[property="${key}"]`;
  let el = document.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(nameOrProp, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export default function Seo(props: SeoProps) {
  useEffect(() => {
    document.title = props.title;

    upsertMeta("name", "description", props.description);
    upsertMeta("property", "og:title", props.ogTitle ?? props.title);
    upsertMeta("property", "og:description", props.ogDescription ?? props.description);
    upsertMeta("property", "og:type", props.ogType ?? "website");
    upsertMeta("property", "og:site_name", "Nadim Dairy Farm");

    upsertMeta("name", "theme-color", " #2d6a3f ".trim());
  }, [props.description, props.ogDescription, props.ogTitle, props.ogType, props.title]);

  return null;
}
