import React, { useState, useEffect } from "react";
import Login from "./components/Login";
import AddResult from "./components/AddResult";
import SearchResult from "./components/SearchResult";
import AdminDashboard from "./components/AdminDashboard";
import Navbar from "./components/Navbar";
import AnalyticsNavigation from "./components/AnalyticsNavigation";
import {
  GpaTrend,
  RankPercentile,
  GpaCalculator,
  AdminBulkMarks,
  SubjectAnalytics,
} from "./components/analytics/AnalyticsPages";
import { ToastProvider } from "./components/ui/ToastContext";
import { ThemeProvider } from "./components/ui/ThemeContext";
import SkipLink from "./components/ui/SkipLink";

function App() {
  const [user, setUser] = useState(null);
  const [activeSection, setActiveSection] = useState("home");

  // ✅ Load user from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem("user");
      }
    }
  }, []);

  useEffect(() => {
    setActiveSection("home");
  }, [user?.role]);

  // 🔓 Logout
  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setActiveSection("home");
  };

  return (
    <ThemeProvider>
      <ToastProvider>
        {!user ? (
          <Login setUser={setUser} />
        ) : (
          <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-dark-100 dark:via-dark-50 dark:to-primary-950 transition-colors duration-300">
            <SkipLink />
            
            {/* ✅ Navbar */}
            <header>
              <Navbar user={user} logout={logout} />
            </header>

            {/* Main Content */}
            <main id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" role="main">
              <AnalyticsNavigation
                userRole={user.role}
                activeSection={activeSection}
                onSectionChange={setActiveSection}
              />

              {activeSection === "home" && user.role === "admin" && (
                <div className="space-y-8 animate-fade-in">
                  <AddResult />
                  <AdminDashboard />
                </div>
              )}

              {activeSection === "home" && user.role === "student" && (
                <div className="animate-fade-in">
                  <SearchResult rollNumber={user.rollNumber} />
                </div>
              )}

              {activeSection === "gpa-trend" && <GpaTrend />}
              {activeSection === "rank" && <RankPercentile />}
              {activeSection === "gpa-calculator" && <GpaCalculator />}
              {activeSection === "subject-analytics" && <SubjectAnalytics userRole={user.role} />}
              {activeSection === "admin-bulk-marks" && user.role === "admin" && <AdminBulkMarks />}
            </main>
          </div>
        )}
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
