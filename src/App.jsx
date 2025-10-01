
import React from "react";
import { useLanguage } from "./context/LanguageContext.jsx";
import LanguageSelector from "./components/LanguageSelector.jsx";

function App() {
  const { language } = useLanguage();

  // Text in both languages
  const text = {
    en: "Hello! Welcome to our site.",
    fr: "Bonjour ! Bienvenue sur notre site.",
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <LanguageSelector />
      <h1>{text[language]}</h1>
    </div>
  );
}

export default App;
