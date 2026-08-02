"use client";

import { useEffect } from "react";

const ServiceWorkerRegister = () => {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      return;
    }

    if (!("serviceWorker" in navigator)) {
      console.warn(
        "Service Worker is not supported in this browser.",
      );

      return;
    }

    const registerServiceWorker = async () => {
      try {
        const registration =
          await navigator.serviceWorker.register("/sw.js", {
            scope: "/",
          });

        console.log(
          "Service Worker registered successfully:",
          registration.scope,
        );
      } catch (error) {
        console.error(
          "Service Worker registration failed:",
          error,
        );
      }
    };

    void registerServiceWorker();
  }, []);

  return null;
};

export default ServiceWorkerRegister;