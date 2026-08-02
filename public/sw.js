const SERVICE_WORKER_VERSION = "v1";

self.addEventListener("install", () => {
  console.log(
    `[Service Worker ${SERVICE_WORKER_VERSION}] Installed`,
  );
});

self.addEventListener("activate", (event) => {
  console.log(
    `[Service Worker ${SERVICE_WORKER_VERSION}] Activated`,
  );

  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  if (event.request.mode === "navigate") {
    console.log(
      "[Service Worker] Navigation request:",
      event.request.url,
    );
  }
});