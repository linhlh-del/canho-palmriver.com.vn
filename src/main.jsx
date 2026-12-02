import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { captureTrackingData, captureClickIds } from "./utils/leadTracking";
import { initGtmEvents } from "./utils/gtm";
import { initCmsTracker, cmsPageView } from './cms/tracker';
import { BrowserRouter } from "react-router-dom";
import "./styles/variables.css";
import "./index.css";
import App from "./App.jsx";

// Lưu UTM (first-touch) + click ID quảng cáo TRƯỚC khi SPA đổi URL.
try {
  captureTrackingData();
  captureClickIds();
} catch {
  /* storage bị chặn */
}
// dataLayer cho GTM: click_call / click_zalo / form_start / section_view / web_vitals
initGtmEvents();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);

const startCmsTracker = () => {
  initCmsTracker({ clicks: true });
  cmsPageView(window.location.pathname);
};
if ('requestIdleCallback' in window) window.requestIdleCallback(startCmsTracker, { timeout: 3000 });
else setTimeout(startCmsTracker, 1500);
