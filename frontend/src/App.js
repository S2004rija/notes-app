// ✅ CLEAN App.js with perfect theme animation integration
import React, { useState, useEffect } from "react";
import SecretDiary from "./components/SecretDiary";
import TodoCalender from "./components/TodoCalender";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("diary");
  const [diaryNotes, setDiaryNotes] = useState(() => {
    const saved = localStorage.getItem("secretDiaryEntries");
    return saved ? JSON.parse(saved) : [];
  });
  const [calendarTasks, setCalendarTasks] = useState(() => {
    const saved = localStorage.getItem("todoCalendarTasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });
  const [backgroundTheme, setBackgroundTheme] = useState(() => {
    return localStorage.getItem("backgroundTheme") || "default";
  });

  useEffect(() => {
    localStorage.setItem("secretDiaryEntries", JSON.stringify(diaryNotes));
  }, [diaryNotes]);

  useEffect(() => {
    localStorage.setItem("todoCalendarTasks", JSON.stringify(calendarTasks));
  }, [calendarTasks]);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", isDarkMode);
    localStorage.setItem("darkMode", isDarkMode);
  }, [isDarkMode]);

  useEffect(() => {
    const themes = ["default", "cloudy", "moonlight", "galaxy", "aurora"];
    document.body.classList.remove(...themes.map((t) => `${t}-theme`));
    document.body.classList.add(`${backgroundTheme}-theme`);
    localStorage.setItem("backgroundTheme", backgroundTheme);
  }, [backgroundTheme]);

  const renderTab = () => {
    switch (activeTab) {
      case "diary": 
        return <SecretDiary notes={diaryNotes} setNotes={setDiaryNotes} />;
      case "todo": 
        return <TodoCalender tasks={calendarTasks} setTasks={setCalendarTasks} />;
      default: 
        return null;
    }
  };

  return (
    <div className="App">
      {/* Theme Animation Layer */}
      {backgroundTheme === "default" && <div className="default-animation" />}
      {backgroundTheme === "cloudy" && <div className="cloudy-animation" />}
      {backgroundTheme === "aurora" && <div className="aurora-animation" />}
      {backgroundTheme === "moonlight" && <div className="moonlight-animation" />}
      {backgroundTheme === "galaxy" && (
        <div className="galaxy-animation">
          {[...Array(40)].map((_, i) => (
            <div
              key={"twinkle" + i}
              className="twinkle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`
              }}
            />
          ))}
          {[...Array(3)].map((_, i) => (
            <div
              key={"comet" + i}
              className="comet"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`
              }}
            />
          ))}
        </div>
      )}

      {/* UI Theme Controls */}
      <div className="theme-controls">
        <button className="toggle-theme" onClick={() => setIsDarkMode((prev) => !prev)}>
          🌓 Toggle Theme
        </button>
        <select
          className="theme-selector"
          value={backgroundTheme}
          onChange={(e) => setBackgroundTheme(e.target.value)}
        >
          <option value="default">🌈 Rainbow</option>
          <option value="cloudy">☁️ Cloudy</option>
          <option value="moonlight">🌕 Moonlight</option>
          <option value="galaxy">🌌 Galaxy</option>
          <option value="aurora">🌄 Aurora</option>
        </select>
      </div>

      {/* Tab Navigation */}
      <div className="suite">
        <div className="tab-bar">
          <button 
            className={activeTab === "diary" ? "active" : ""} 
            onClick={() => setActiveTab("diary")}
          >
            📔 Secret Diary
          </button>
          <button 
            className={activeTab === "todo" ? "active" : ""} 
            onClick={() => setActiveTab("todo")}
          >
            ✅ To-Do + Calendar
          </button>
        </div>
        {renderTab()}
      </div>
    </div>
  );
}

export default App;
