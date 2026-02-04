import { useEffect } from "react";
import { useLocation } from "wouter";

export default function ScrollToTop() {
  const [loc] = useLocation();
  useEffect(() => {
    // If route changes, scroll top (for any future pages)
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [loc]);
  return null;
}
