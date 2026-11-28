import { useState, useEffect, useCallback } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { initialComplaints } from "./data/initialData";
import { supabase } from "./lib/supabase";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import StudentDashboard from "./components/StudentDashboard";
import SubmitComplaint from "./components/SubmitComplaint";
import MyComplaints from "./components/MyComplaints";
import AdminDashboard from "./components/AdminDashboard";
import ComplaintModal from "./components/ComplaintModal";

const mapRowToComplaint = (row) => ({
  id: row.id,
  title: row.title,
  category: row.category,
  description: row.description,
  priority: row.priority,
  status: row.status,
  studentEmail: row.student_email,
  studentName: row.student_name,
  date: row.date,
});

const mapComplaintToRow = (item) => ({
  id: item.id,
  title: item.title,
  category: item.category,
  description: item.description,
  priority: item.priority,
  status: item.status,
  student_email: item.studentEmail,
  student_name: item.studentName,
  date: item.date,
});

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("resolvedesk_theme") || "dark";
  });

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("resolvedesk_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [complaints, setComplaints] = useState(() => {
    const saved = localStorage.getItem("resolvedesk_complaints");
    return saved ? JSON.parse(saved) : initialComplaints;
  });

  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [toast, setToast] = useState(null);

  const showNotification = useCallback((message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  }, []);

  useEffect(() => {
    localStorage.setItem("resolvedesk_theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("resolvedesk_complaints", JSON.stringify(complaints));
  }, [complaints]);

  useEffect(() => {
    if (!supabase) return;

    let active = true;
    const loadComplaints = async () => {
      const { data, error } = await supabase
        .from("complaints")
        .select("*")
        .order("created_at", { ascending: false });

      if (!active) return;
      if (error) {
        showNotification(error.message || "Could not sync complaints from Supabase.", "error");
        return;
      }
      if (data && data.length > 0) {
        setComplaints(data.map(mapRowToComplaint));
      }
    };

    loadComplaints();
    return () => {
      active = false;
    };
  }, [showNotification]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("resolvedesk_user", JSON.stringify(userData));
    setActiveTab("dashboard");
    showNotification(`Welcome back, ${userData.name}`);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("resolvedesk_user");
  };

  const handleAddComplaint = async (newComplaintData) => {
    try {
      const uniqueSuffix = `${Date.now().toString().slice(-4)}-${Math.floor(
        10 + Math.random() * 89
      )}`;
      const newEntry = {
        ...newComplaintData,
        id: `CMP-${uniqueSuffix}`,
        status: "Pending",
        studentEmail: user.email,
        studentName: user.name,
        date: new Date().toISOString().split("T")[0],
      };

      if (supabase) {
        const { error } = await supabase
          .from("complaints")
          .insert([mapComplaintToRow(newEntry)]);
        if (error) throw error;
      }

      setComplaints((prev) => [newEntry, ...prev]);
      setActiveTab("my-complaints");
      showNotification("Complaint submitted successfully.");
    } catch (err) {
      console.error("Complaint submit error:", err);
      showNotification(
        err?.message || "Failed to submit complaint. Please try again.",
        "error"
      );
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      if (supabase) {
        const { error } = await supabase
          .from("complaints")
          .update({ status: newStatus })
          .eq("id", id);
        if (error) throw error;
      }

      setComplaints((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
      );
      showNotification(`Ticket ${id} marked as ${newStatus}.`);
    } catch (err) {
      showNotification(err?.message || "Unable to update ticket status.", "error");
    }
  };

  const handleDeleteComplaint = async (id) => {
    try {
      if (supabase) {
        const { error } = await supabase.from("complaints").delete().eq("id", id);
        if (error) throw error;
      }

      setComplaints((prev) => prev.filter((item) => item.id !== id));
      showNotification(`Ticket ${id} permanently removed.`);
    } catch (err) {
      showNotification(err?.message || "Failed to delete complaint.", "error");
    }
  };

  const isDark = theme === "dark";

  if (!user) {
    return <Login onLogin={handleLogin} theme={theme} onToggleTheme={toggleTheme} />;
  }

  const studentComplaints = complaints.filter((c) => c.studentEmail === user.email);

  return (
    <div
      className={`min-h-screen overflow-x-hidden transition-colors duration-200 ${
        isDark ? "bg-[#161519] text-[#ece8e1]" : "bg-[#f5efe4] text-[#2a2520]"
      }`}
    >
      <Navbar
        user={user}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {toast && (
        <div
          className={`fixed bottom-4 left-4 right-4 sm:left-auto sm:bottom-5 sm:right-5 z-50 flex items-center gap-2.5 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl border text-xs sm:text-sm font-medium shadow-xl max-w-md sm:ml-auto ${
            isDark
              ? "bg-[#232129] border-[#34313c] text-[#ece8e1]"
              : "bg-[#fbf8f2] border-[#e2d8c7] text-[#2a2520]"
          }`}
        >
          {toast.type === "error" ? (
            <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
          )}
          <span className="truncate">{toast.message}</span>
        </div>
      )}

      <main className="max-w-6xl w-full mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8">
        {user.role === "admin" ? (
          <AdminDashboard
            complaints={complaints}
            onStatusChange={handleStatusChange}
            onDelete={handleDeleteComplaint}
            onViewDetails={setSelectedComplaint}
            theme={theme}
          />
        ) : (
          <>
            {activeTab === "dashboard" && (
              <StudentDashboard
                complaints={studentComplaints}
                onNavigateSubmit={() => setActiveTab("submit")}
                onViewDetails={setSelectedComplaint}
                theme={theme}
              />
            )}
            {activeTab === "submit" && (
              <SubmitComplaint onAddComplaint={handleAddComplaint} theme={theme} />
            )}
            {activeTab === "my-complaints" && (
              <MyComplaints
                complaints={studentComplaints}
                onViewDetails={setSelectedComplaint}
                theme={theme}
              />
            )}
          </>
        )}
      </main>

      <ComplaintModal
        complaint={selectedComplaint}
        onClose={() => setSelectedComplaint(null)}
        theme={theme}
      />
    </div>
  );
}