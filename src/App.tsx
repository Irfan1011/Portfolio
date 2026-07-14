import { useEffect, useState } from "react";

import Theme from "@components/ui/Theme";
import Header from "@components/Header";
import Main from "@components/Main";
import Footer from "@components/Footer";
import Loading from "@components/ui/Loading";

import "./App.css";

function App() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [loadingProgress, setLoadingProgress] = useState(0);

  useEffect(() => {
    //Set system theme
    const mediaQuery = "(prefers-color-scheme: dark)";
    setTheme(() => (window.matchMedia(mediaQuery).matches ? "dark" : "light"));
  }, []);

  useEffect(() => {
    //Add Loading Screen
    if (loadingProgress >= 100) return;

    const timer = setTimeout(() => {
      setLoadingProgress((prev) => (prev += 5));
    }, 100);

    return () => clearTimeout(timer);
  }, [loadingProgress]);

  return (
    <main className={`relative overflow-clip ${theme}`}>
      {loadingProgress < 100 ? (
        <Loading progress={loadingProgress} />
      ) : (
        <>
          <div className="absolute top-5 right-5 z-1">
            <Theme theme={theme} onSelectTheme={setTheme} />
          </div>
          <Header />
          <Main />
          <Footer />
        </>
      )}
    </main>
  );
}

export default App;
