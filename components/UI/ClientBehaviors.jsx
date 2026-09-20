"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

export default function ClientBehaviors() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    let cleanupFns = [];

    const routeClickHandler = (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const link = target?.closest("a[href]");
      if (!link || link.target || link.hasAttribute("download")) return;

      const href = link.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;

      const url = new URL(href, window.location.origin);
      if (url.origin !== window.location.origin) return;

      event.preventDefault();
      router.push(`${url.pathname}${url.search}${url.hash}`);
    };

    document.addEventListener("click", routeClickHandler);
    cleanupFns.push(() => document.removeEventListener("click", routeClickHandler));

    const initInteractions = () => {

      const expTabs = Array.from(document.querySelectorAll(".experience-tabs li"));
      const expMainImg = document.getElementById("expMainImg");
      const expCaption = document.getElementById("expCaption");
      expTabs.forEach((tab) => {
        const handler = () => {
          if (!expMainImg || !expCaption || tab.classList.contains("active")) return;
          expTabs.forEach((item) => item.classList.remove("active"));
          tab.classList.add("active");
          expMainImg.style.opacity = 0;
          window.setTimeout(() => {
            expMainImg.src = tab.dataset.img || expMainImg.src;
            expMainImg.alt = tab.textContent.trim();
            expCaption.textContent = tab.dataset.text || expCaption.textContent;
            expMainImg.style.opacity = 1;
          }, 300);
        };
        tab.addEventListener("click", handler);
        cleanupFns.push(() => tab.removeEventListener("click", handler));
      });

      const faqButtons = Array.from(document.querySelectorAll(".faq-question"));
      faqButtons.forEach((button) => {
        const handler = () => {
          const item = button.closest(".faq-item");
          if (!item) return;
          const isOpen = item.classList.contains("active");
          const list = item.closest(".faq-list");
          list?.querySelectorAll(".faq-item.active").forEach((openItem) => {
            if (openItem !== item) {
              openItem.classList.remove("active");
              const icon = openItem.querySelector(".faq-icon");
              if (icon) icon.textContent = "+";
            }
          });
          item.classList.toggle("active", !isOpen);
          const icon = item.querySelector(".faq-icon");
          if (icon) icon.textContent = isOpen ? "+" : "-";
        };
        button.addEventListener("click", handler);
        cleanupFns.push(() => button.removeEventListener("click", handler));
      });

      const popup = document.getElementById("weddingPopup");
      const openButton = document.querySelector(".wedding-popup-open");
      const closeButton = document.querySelector(".wedding-popup-close");
      const form = document.getElementById("weddingProposalForm");
      if (popup && openButton && closeButton) {
        const close = () => {
          popup.classList.remove("active");
          document.body.style.overflow = "";
        };
        const open = () => {
          popup.classList.add("active");
          document.body.style.overflow = "hidden";
        };
        const outside = (event) => {
          if (event.target === popup) close();
        };
        const keydown = (event) => {
          if (event.key === "Escape" && popup.classList.contains("active")) close();
        };
        const submit = (event) => {
          event.preventDefault();
          window.alert("Thank you! Your wedding proposal request has been submitted.");
          form?.reset();
          close();
        };
        openButton.addEventListener("click", open);
        closeButton.addEventListener("click", close);
        popup.addEventListener("click", outside);
        document.addEventListener("keydown", keydown);
        form?.addEventListener("submit", submit);
        cleanupFns.push(() => {
          openButton.removeEventListener("click", open);
          closeButton.removeEventListener("click", close);
          popup.removeEventListener("click", outside);
          document.removeEventListener("keydown", keydown);
          form?.removeEventListener("submit", submit);
        });
      }
    };

    initInteractions();

    return () => {
      cleanupFns.forEach((cleanup) => cleanup());
      document.body.style.overflow = "";
    };
  }, [pathname, router]);

  return null;
}
