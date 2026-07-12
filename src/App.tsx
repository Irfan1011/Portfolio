import { useEffect, useState } from "react";

import Theme from "@components/ui/Theme";
import Header from "@components/Header";
import Main from "@components/Main";
import Footer from "@components/Footer";
import Loading from "@components/ui/Loading";

import "./App.css";

function App() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    //Set system theme
    const mediaQuery = "(prefers-color-scheme: dark)";
    setTheme(() => (window.matchMedia(mediaQuery).matches ? "dark" : "light"));

    //Add Loading Screen
    const loading = async function () {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setIsLoading(false);
    };

    loading();
  }, []);

  return (
    <main className={`relative overflow-clip ${theme}`}>
      {isLoading ? (
        <Loading />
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
