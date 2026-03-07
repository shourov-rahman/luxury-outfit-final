import { initReveal, initSmoothScroll } from "../../../lib/utils";
import { initFAQ, renderFAQ } from "./components/FAQ";
import { renderFooter } from "./components/Footer";
import { renderHero } from "./components/Hero";
import { renderProblemAgitation } from "./components/ProblemAgitation";
import { renderRiskReversal } from "./components/RiskReversal";
import { renderSizeFit } from "./components/SizeFit";
import { renderSocialProof } from "./components/SocialProof";
import { renderSolutionShowcase } from "./components/SolutionShowcase";
import { renderUrgencyBanner } from "./components/UrgencyBanner";
import { renderUseCases } from "./components/UseCases";

export const initHighWaistShaper = (appElement) => {
  // 1. Build the Page Structure
  const content = `
    <main id="main-content">
      ${renderHero()}
      ${renderProblemAgitation()}
      ${renderSolutionShowcase()}
      ${renderSocialProof()}
      ${renderSizeFit()}
      ${renderUseCases()}
      ${renderRiskReversal()}
      ${renderUrgencyBanner()}
      ${renderFAQ()}
    </main>
    ${renderFooter()}
  `;

  // 2. Render Content
  appElement.innerHTML = content;

  // 3. Initialize Interactivity
  initFAQ();
  initReveal();
  initSmoothScroll();
};
