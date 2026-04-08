import { lazy, Suspense, useState, useEffect } from "react";
import "./App.css";

const CharacterModel = lazy(() => import("./components/Character"));
const MainContainer = lazy(() => import("./components/MainContainer"));
import { LoadingProvider } from "./context/LoadingProvider";
import Resume from "./components/Resume";

const App = () => {
  const [showResume, setShowResume] = useState(window.location.hash === "#resume");

  useEffect(() => {
    const onHashChange = () => {
      setShowResume(window.location.hash === "#resume");
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHashChange);

    // Scroll Reveal Animation
    const reveal = () => {
      const reveals = document.querySelectorAll(".reveal");
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("active");
            }
          });
        },
        { threshold: 0.1 }
      );
      reveals.forEach((el) => observer.observe(el));
    };
    reveal();

    return () => {
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  if (showResume) {
    return (
      <div style={{ backgroundColor: "var(--backgroundColor)", minHeight: "100vh" }}>
        <Resume onBack={() => { window.location.hash = ""; }} />
      </div>
    );
  }

  return (
    <>
      <LoadingProvider>
        <Suspense>
          <MainContainer>
            <Suspense>
              <CharacterModel />
            </Suspense>
          </MainContainer>
        </Suspense>
      </LoadingProvider>
    </>
  );
};

export default App;
