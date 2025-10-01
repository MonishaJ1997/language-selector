import React from "react";
import { useLanguage } from "../context/LanguageContext.jsx";

const LanguageSelector = () => {
  const { language, changeLanguage } = useLanguage();

  return (
    <div style={{ marginBottom: "20px" }}>
      <button
        onClick={() => changeLanguage("en")}
        disabled={language === "en"}
        style={{ marginRight: "10px" }}
      >
        English
      </button>
      <button
        onClick={() => changeLanguage("fr")}
        disabled={language === "fr"}
      >
        French
      </button>
    </div>
  );
};

export default LanguageSelector;
