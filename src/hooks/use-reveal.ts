import { useEffect, useRef } from "react";

/** Marca cada .reveal-item com data-visible quando ele mesmo entra na tela; os que entram juntos ganham a cascata (--i). */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }, i) => {
            const el = target as HTMLElement;
            el.style.setProperty("--i", `${i}`);
            el.dataset.visible = "true";
            observer.unobserve(el);
          });
      },
      { rootMargin: "0px 0px -80px 0px" },
    );

    ref.current?.querySelectorAll(".reveal-item").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return ref;
}
