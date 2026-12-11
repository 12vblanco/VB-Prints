import { useEffect } from "react";
import CookieConsent, { getCookieConsentValue } from "react-cookie-consent";
import {
  Link,
  Navigate,
  Route,
  BrowserRouter as Router,
  Routes,
  useLocation,
} from "react-router-dom";
import { CONSENT_COOKIE, loadAnalytics, trackPageView } from "./analytics";
import Footer from "./layout/Footer";
import Navbar from "./layout/navbar/NavBar";
import NotFound from "./screens/NotFound";
import Terms from "./screens/Terms";
import Bio from "./screens/bio/Bio";
import Contact from "./screens/contact/Contact";
import Home from "./screens/home/Home";

if (getCookieConsentValue(CONSENT_COOKIE) === "true") loadAnalytics();

// Scroll to the top and record a page view on every route change.
function RouteChange() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    trackPageView();
  }, [pathname, search]);
  return null;
}

function App() {
  return (
    <Router>
      <RouteChange />
      <CookieConsent
        cookieName={CONSENT_COOKIE}
        enableDeclineButton
        buttonText="Accept"
        declineButtonText="Decline"
        onAccept={() => {
          loadAnalytics();
          trackPageView();
        }}
        style={{
          background: "rgba(3, 3, 3, 0.85)",
          fontWeight: "500",
          alignItems: "center",
          // Sizes shrink on small phones so the banner doesn't cover the page.
          fontSize: "clamp(14px, 3.6vw, 16px)",
        }}
        buttonStyle={{
          borderRadius: "50px",
          padding: "clamp(8px, 2.2vw, 14px) clamp(18px, 5vw, 28px)",
          margin: "clamp(6px, 2vw, 15px)",
          fontSize: "clamp(14px, 3.6vw, 16px)",
          fontWeight: "700",
          background: "var(--bright)",
          color: "var(--dark)",
        }}
        declineButtonStyle={{
          borderRadius: "50px",
          padding: "clamp(8px, 2.2vw, 14px) clamp(18px, 5vw, 28px)",
          margin: "clamp(6px, 2vw, 15px)",
          fontSize: "clamp(14px, 3.6vw, 16px)",
          fontWeight: "700",
          background: "transparent",
          border: "2px solid var(--bright)",
          color: "var(--bright)",
        }}
        contentStyle={{ textAlign: "left", margin: "clamp(10px, 3vw, 15px)" }}
      >
        I&rsquo;d like to use Google Analytics cookies to see, anonymously, how visitors use this
        site. They are only set if you accept. More in my{" "}
        <Link to="/terms" style={{ color: "var(--red)" }}>
          terms &amp; conditions
        </Link>
        .
      </CookieConsent>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="/bio" element={<Bio />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
