import '@fortawesome/fontawesome-free/css/all.min.css';
import { initHighWaistShaper } from "./pages/landing-page/high-waist-shaper";
import { initLandingPageIndex } from "./pages/landing-page/index";

const app = document.getElementById("app");

if (app) {
  const path = window.location.pathname;

  // Normalize path (remove trailing slash and index.html)
  const normalizedPath = path.replace(/\/index\.html$/, "/").replace(/\/$/, "");

  if (normalizedPath === "/landing-page" || normalizedPath === "") {
    initLandingPageIndex(app);
  } else if (normalizedPath === "/landing-page/high-waist-shaper") {
    initHighWaistShaper(app);
  } else if (normalizedPath === "/landing-page/high-waist-shaper-belt") {
    // For now, show high-waist-shaper as a template or a "Coming Soon"
    app.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:center;height:100vh;font-family:sans-serif;"><h1>High Waist Shaper Belt - Coming Soon!</h1></div>';
  } else {
    // Default or 404
    initHighWaistShaper(app);
  }
} else {
  console.error("#app element not found");
}
