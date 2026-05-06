import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Rocket,
  Bell,
  Plus,
  BrainCircuit,
  CheckCircle2,
  Clock3,
  Users,
  Briefcase,
  X,
  UserPlus,
  FolderPlus,
  Trash2
} from "lucide-react";

const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const load = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? d;
  } catch {
    return d;
  }
};

const uid = () => Date.now() + Math.random();

function Intro({ onNext }) {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,.25),transparent_35%),radial-gradient(circle_at_70%_30%,rgba(217,70,239,.25),transparent_35%),radial-gradient(circle_at_20%_80%,rgba(124,58,237,.18),transparent_35%)]" />

      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="z-10 text-center px-6"
      >
        <div className="mx-auto mb-8 h-28 w-28 rounded-full bg-white/10 backdrop-blur-xl border border-cyan-400/30 shadow-[0_0_70px_rgba(34,211,238,.5)] flex items-center justify-center">
          <Sparkles className="text-cyan-300" />
        </div>

        <h1 className="text-6xl md:text-8xl font-black bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-violet-400 bg-clip-text text-transparent">
          EtharaFlow AI
        </h1>

        <p className="mt-6 text-2xl text-slate-200">
          Build Faster. Think Smarter.
        </p>

        <motion.button
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.98 }}
          onClick={onNext}
          className="mt-10 px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-fuchsia-600 inline-flex items-center gap-2 shadow-[0_0_40px_rgba(217,70,239,.35)]"
        >
          <Rocket />
          Launch
        </motion.button>
      </motion.div>
    </div>
  );
}

function Auth({ onNext }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");

  const submit = () => {
    if (!email) return;
    save("user", { email });
    onNext();
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,.2),transparent_25%),radial-gradient(circle_at_80%_30%,rgba(217,70,239,.2),transparent_25%)]" />

      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="z-10 w-full max-w-md rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/10 p-8 shadow-[0_0_50px_rgba(34,211,238,.15)]"
      >
        <h2 className="text-3xl font-bold mb-2">
          {mode === "login" ? "Welcome Back" : "Create Account"}
        </h2>

        <p className="text-slate-400 mb-6">Access EtharaFlow AI</p>

        <div className="space-y-4">
          {mode === "signup" && (
            <input
              className="w-full rounded-xl bg-white/10 p-3 outline-none"
              placeholder="Full name"
            />
          )}

          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl bg-white/10 p-3 outline-none"
            placeholder="Email"
          />

          <input
            type="password"
            className="w-full rounded-xl bg-white/10 p-3 outline-none"
            placeholder="Password"
          />

          <button
            onClick={submit}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-fuchsia-600"
          >
            Enter Workspace
          </button>
        </div>

        <button
          onClick={() => setMode(mode === "login" ? "signup" : "login")}
          className="mt-5 text-cyan-300"
        >
          {mode === "login"
            ? "Need an account? Sign up"
            : "Already have an account? Log in"}
        </button>
      </motion.div>
    </div>
  );
}

function Dashboard() {
  const [projects, setProjects] = useState(load("projects", ["EtharaFlow Core"]));
  const [members, setMembers] = useState(load("members", ["Aaditya"]));
  const [tasks, setTasks] = useState(
    load("tasks", [
      {
        id: uid(),
        title: "Neural API Gateway",
        status: "progress",
        priority: "High",
        assigned: "Aaditya"
      },
      {
        id: uid(),
        title: "Quantum UI Prototype",
        status: "todo",
        priority: "Medium",
        assigned: "Aaditya"
      }
    ])
  );

  const [notifications, setNotifications] = useState(
    load("notifications", ["Workspace initialized"])
  );

  const [notifOpen, setNotifOpen] = useState(false);

  const [taskTitle, setTaskTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [assigned, setAssigned] = useState("Aaditya");

  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [showMemberModal, setShowMemberModal] = useState(false);

  const [projectName, setProjectName] = useState("");
  const [memberName, setMemberName] = useState("");

  useEffect(() => save("projects", projects), [projects]);
  useEffect(() => save("members", members), [members]);
  useEffect(() => save("tasks", tasks), [tasks]);
  useEffect(() => save("notifications", notifications), [notifications]);

  const stats = useMemo(
    () => ({
      projects: projects.length,
      members: members.length,
      completed: tasks.filter((t) => t.status === "done").length,
      pending: tasks.filter((t) => t.status !== "done").length
    }),
    [projects, members, tasks]
  );

  const addTask = () => {
    if (!taskTitle) return;

    setTasks([
      ...tasks,
      {
        id: uid(),
        title: taskTitle,
        status: "todo",
        priority,
        assigned
      }
    ]);

    setNotifications([`Task created: ${taskTitle}`, ...notifications]);
    setTaskTitle("");
    setShowTaskModal(false);
  };

  const addProject = () => {
    if (!projectName) return;
    setProjects([...projects, projectName]);
    setNotifications([`Project added: ${projectName}`, ...notifications]);
    setProjectName("");
    setShowProjectModal(false);
  };

  const addMember = () => {
    if (!memberName) return;
    setMembers([...members, memberName]);
    setNotifications([`Member added: ${memberName}`, ...notifications]);
    setMemberName("");
    setShowMemberModal(false);
  };

  const deleteProject = (name) => {
    setProjects(projects.filter((p) => p !== name));
    setNotifications([`Project deleted: ${name}`, ...notifications]);
  };

  const deleteMember = (name) => {
    setMembers(members.filter((m) => m !== name));
    setNotifications([`Member removed: ${name}`, ...notifications]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
    setNotifications(["Task deleted", ...notifications]);
  };

  const setStatus = (id, status) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, status } : t)));
  };

  const optimize = () => {
    const todo = tasks.find((t) => t.status === "todo");

    if (todo) {
      setStatus(todo.id, "progress");
      setNotifications([`AI optimized: ${todo.title}`, ...notifications]);
    }
  };

  const badgeColor = (status) => {
    if (status === "done") return "bg-emerald-500";
    if (status === "progress") return "bg-amber-500";
    return "bg-pink-500";
  };

  return (
    <div className="min-h-screen bg-black text-white p-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(217,70,239,.12),transparent_25%),radial-gradient(circle_at_bottom_left,rgba(34,211,238,.12),transparent_25%)]" />

      <div className="relative z-10">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-5xl font-black bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">
              EtharaFlow AI
            </h1>
            <p className="text-slate-400 mt-2">Mission Control Dashboard</p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setShowProjectModal(true)}
              className="p-3 rounded-2xl bg-cyan-500/20"
            >
              <FolderPlus />
            </button>

            <button
              onClick={() => setShowMemberModal(true)}
              className="p-3 rounded-2xl bg-purple-500/20"
            >
              <UserPlus />
            </button>

            <button
              onClick={() => setNotifOpen(!notifOpen)}
              className="p-3 rounded-2xl bg-white/10"
            >
              <Bell />
            </button>

            <button
              onClick={() => setShowTaskModal(true)}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-fuchsia-600 inline-flex gap-2"
            >
              <Plus />
              New Task
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-10">
          {[
            ["Projects", stats.projects, Briefcase],
            ["Members", stats.members, Users],
            ["Completed", stats.completed, CheckCircle2],
            ["Pending", stats.pending, Clock3]
          ].map(([label, value, Icon], i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.04, y: -4 }}
              className="bg-white/10 border border-white/10 rounded-3xl p-6 shadow-[0_0_35px_rgba(34,211,238,.08)]"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-slate-400">{label}</p>
                  <h2 className="text-3xl mt-2 font-bold">{value}</h2>
                </div>
                <Icon className="text-cyan-300" />
              </div>
            </motion.div>
          ))}
        </div>

        {notifOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-6 p-4 rounded-2xl bg-white/10 border border-white/10 max-h-48 overflow-auto"
          >
            {notifications.map((n, i) => (
              <p key={i} className="text-sm py-1 text-slate-200">
                • {n}
              </p>
            ))}
          </motion.div>
        )}

        <div className="grid grid-cols-3 gap-8">
          <div className="col-span-2 bg-white/10 border border-white/10 rounded-3xl p-6">
            <h2 className="text-2xl mb-5 font-semibold">
              Active Missions
            </h2>

            <div className="space-y-4">
              {tasks.map((t) => (
                <motion.div
                  key={t.id}
                  whileHover={{ scale: 1.02 }}
                  className="p-5 rounded-2xl bg-black/40 border border-cyan-500/20 flex justify-between items-start"
                >
                  <div>
                    <h3 className="text-lg font-semibold">
                      {t.title}
                    </h3>

                    <p className="text-slate-400 mt-1">
                      Assigned to {t.assigned}
                    </p>

                    <div className="flex gap-2 mt-3">
                      {["todo", "progress", "done"].map((s) => (
                        <button
                          key={s}
                          onClick={() => setStatus(t.id, s)}
                          className={`px-2 py-1 text-xs rounded ${
                            t.status === s
                              ? "bg-cyan-500"
                              : "bg-white/10"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="text-right">
                    <span
                      className={`px-3 py-1 rounded-full text-xs ${badgeColor(
                        t.status
                      )}`}
                    >
                      {t.status}
                    </span>

                    <p className="text-fuchsia-300 text-xs mt-3">
                      {t.priority} Priority
                    </p>

                    <button
                      onClick={() => deleteTask(t.id)}
                      className="mt-3 text-red-400 hover:text-red-300 ml-auto block"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="bg-white/10 border border-white/10 rounded-3xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <BrainCircuit className="text-cyan-300" />
              <h2 className="text-xl font-semibold">
                AI Copilot
              </h2>
            </div>

            <p className="text-slate-300 leading-7">
              Suggested next step: prioritize the highest
              pending task and move execution forward.
            </p>

            <button
              onClick={optimize}
              className="mt-6 w-full py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-fuchsia-600"
            >
              Run Optimization
            </button>
          </div>
        </div>

        <AnimatePresence>
          {showTaskModal && (
            <Modal title="Create Task" onClose={() => setShowTaskModal(false)}>
              <input
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                placeholder="Task title"
                className="w-full p-3 rounded-xl bg-white/10 outline-none mb-3"
              />

              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full p-3 rounded-xl bg-white/10 outline-none mb-3"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>

              <select
                value={assigned}
                onChange={(e) => setAssigned(e.target.value)}
                className="w-full p-3 rounded-xl bg-white/10 outline-none mb-4"
              >
                {members.map((m, i) => (
                  <option key={i}>{m}</option>
                ))}
              </select>

              <button
                onClick={addTask}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-fuchsia-600"
              >
                Create
              </button>
            </Modal>
          )}

          {showProjectModal && (
            <Modal title="Projects" onClose={() => setShowProjectModal(false)}>
              <input
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="Project name"
                className="w-full p-3 rounded-xl bg-white/10 outline-none mb-4"
              />

              <button
                onClick={addProject}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-fuchsia-600 mb-4"
              >
                Add Project
              </button>

              <div className="space-y-2 max-h-40 overflow-auto">
                {projects.map((p, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center bg-white/5 p-3 rounded-xl"
                  >
                    <span>{p}</span>
                    <button onClick={() => deleteProject(p)}>
                      <Trash2 size={16} className="text-red-400" />
                    </button>
                  </div>
                ))}
              </div>
            </Modal>
          )}

          {showMemberModal && (
            <Modal title="Members" onClose={() => setShowMemberModal(false)}>
              <input
                value={memberName}
                onChange={(e) => setMemberName(e.target.value)}
                placeholder="Member name"
                className="w-full p-3 rounded-xl bg-white/10 outline-none mb-4"
              />

              <button
                onClick={addMember}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-fuchsia-600 mb-4"
              >
                Add Member
              </button>

              <div className="space-y-2 max-h-40 overflow-auto">
                {members.map((m, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center bg-white/5 p-3 rounded-xl"
                  >
                    <span>{m}</span>
                    <button onClick={() => deleteMember(m)}>
                      <Trash2 size={16} className="text-red-400" />
                    </button>
                  </div>
                ))}
              </div>
            </Modal>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Modal({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70">
      <div className="w-[500px] max-w-[95%] bg-slate-800 border-4 border-cyan-400 rounded-3xl p-6 shadow-[0_0_80px_rgba(34,211,238,.6)]">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-2xl font-bold text-white">{title}</h2>

          <button
            onClick={onClose}
            className="text-red-400 text-xl"
          >
            <X />
          </button>
        </div>

        {children}
      </div>
    </div>
  );
}

export default function App() {
  const [stage, setStage] = useState("intro");

  return (
    <AnimatePresence mode="wait">
      {stage === "intro" && (
        <Intro key="intro" onNext={() => setStage("auth")} />
      )}

      {stage === "auth" && (
        <Auth key="auth" onNext={() => setStage("dashboard")} />
      )}

      {stage === "dashboard" && (
        <Dashboard key="dashboard" />
      )}
    </AnimatePresence>
  );
}