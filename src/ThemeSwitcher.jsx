import React, { useState } from "react";

function ThemeSwitcher() {

  const [darkMode, setDarkMode] = useState(false);

  return (
    <div
      style={{
        minHeight: "300px",
        padding: "30px",
        backgroundColor: darkMode ? "#222" : "#fff",
        color: darkMode ? "#fff" : "#222"
      }}
    >
      <h2>Theme Switcher</h2>

      <p>
        Current Theme: {darkMode ? "Dark Theme" : "Light Theme"}
      </p>

      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "Light Theme" : "Dark Theme"}
      </button>

    </div>
  );
}

export default ThemeSwitcher;