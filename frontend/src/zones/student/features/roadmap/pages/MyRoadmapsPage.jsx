
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  Code2,
  Compass,
  Filter,
  Layers3,
  MoreHorizontal,
  Plus,
  Search,
  Sparkles,
  Target,
  TrendingUp,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const roadmaps = [
  {
    id: "java-dsa",
    title: "Java & Data Structures",
    category: "Programming",
    description:
      "Build strong Java fundamentals and master essential data structures and algorithms.",
    level: "Beginner",
    duration: "8 weeks",
    progress: 68,
    completed: 17,
    total: 25,
    icon: Code2,
    accent: "#7C8FF7",
    status: "In progress",
    updated: "Continue learning",
  },
  {
    id: "fullstack",
    title: "Full-Stack Web Development",
    category: "Web Development",
    description:
      "Learn frontend fundamentals, backend APIs, databases, and deployment.",
    level: "Intermediate",
    duration: "12 weeks",
    progress: 32,
    completed: 8,
    total: 25,
    icon: Layers3,
    accent: "#35B8A0",
    status: "In progress",
    updated: "Continue learning",
  },
  {
    id: "agentic-ai",
    title: "Agentic AI Engineering",
    category: "Artificial Intelligence",
    description:
      "Explore LLMs, tool calling, agent workflows, memory, and multi-agent systems.",
    level: "Intermediate",
    duration: "10 weeks",
    progress: 12,
    completed: 3,
    total: 24,
    icon: Sparkles,
    accent: "#B18AE8",
    status: "In progress",
    updated: "Continue learning",
  },
  {
    id: "sql",
    title: "SQL & Database Fundamentals",
    category: "Databases",
    description:
      "Practice relational database concepts, joins, queries, and database design.",
    level: "Beginner",
    duration: "4 weeks",
    progress: 100,
    completed: 16,
    total: 16,
    icon: BookOpen,
    accent: "#E4A65B",
    status: "Completed",
    updated: "Review roadmap",
  },
];

const filters = ["All roadmaps", "In progress", "Completed"];

function ProgressBar({ progress, accent }) {
  return (
    <div
      className="h-2 overflow-hidden rounded-full"
      style={{ backgroundColor: "var(--border)" }}
    >
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="h-full rounded-full"
        style={{ backgroundColor: accent }}
      />
    </div>
  );
}

function RoadmapCard({ roadmap, index, onOpen }) {
  const Icon = roadmap.icon;
  const completed = roadmap.status === "Completed";

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.35 }}
      whileHover={{ y: -4 }}
      className="group flex h-full flex-col rounded-2xl border p-5 transition-shadow hover:shadow-lg sm:p-6"
      style={{
        backgroundColor: "var(--surface)",
        borderColor: "var(--border)",
        color: "var(--text)",
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
          style={{
            color: roadmap.accent,
            backgroundColor: `${roadmap.accent}18`,
          }}
        >
          <Icon size={23} />
        </div>

        <span
          className="rounded-full px-3 py-1 text-xs font-semibold"
          style={{
            color: completed ? "#2B9B78" : "var(--muted)",
            backgroundColor: completed
              ? "rgba(43,155,120,0.12)"
              : "var(--surface-soft)",
          }}
        >
          {roadmap.status}
        </span>
      </div>

      <div className="mt-5">
        <p
          className="text-xs font-semibold uppercase tracking-wider"
          style={{ color: roadmap.accent }}
        >
          {roadmap.category}
        </p>

        <h2 className="mt-2 text-lg font-bold leading-snug">
          {roadmap.title}
        </h2>

        <p
          className="mt-2 min-h-[60px] text-sm leading-6"
          style={{ color: "var(--muted)" }}
        >
          {roadmap.description}
        </p>
      </div>

      <div
        className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs"
        style={{ color: "var(--muted)" }}
      >
        <span className="inline-flex items-center gap-1.5">
          <Target size={14} />
          {roadmap.level}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock3 size={14} />
          {roadmap.duration}
        </span>
      </div>

      <div
        className="mt-5 border-t pt-5"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="mb-3 flex items-center justify-between gap-3 text-sm">
          <span style={{ color: "var(--muted)" }}>
            {completed ? "Roadmap completed" : "Your progress"}
          </span>
          <span className="font-bold">{roadmap.progress}%</span>
        </div>

        <ProgressBar
          progress={roadmap.progress}
          accent={roadmap.accent}
        />

        <div
          className="mt-3 flex items-center justify-between gap-3 text-xs"
          style={{ color: "var(--muted)" }}
        >
          <span>
            {roadmap.completed} of {roadmap.total} milestones
          </span>
          {completed && (
            <span className="inline-flex items-center gap-1 font-medium text-emerald-600">
              <CheckCircle2 size={14} />
              Completed
            </span>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onOpen(roadmap)}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition hover:opacity-90"
        style={{
          backgroundColor: "var(--surface-soft)",
          color: "var(--text)",
          border: "1px solid var(--border)",
        }}
      >
        {completed ? "Review roadmap" : "Continue learning"}
        <ArrowRight size={16} />
      </button>
    </motion.article>
  );
}

export default function MyRoadmapsPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All roadmaps");

  const filteredRoadmaps = useMemo(() => {
    const query = search.trim().toLowerCase();

    return roadmaps.filter((roadmap) => {
      const matchesSearch =
        !query ||
        roadmap.title.toLowerCase().includes(query) ||
        roadmap.category.toLowerCase().includes(query) ||
        roadmap.description.toLowerCase().includes(query);

      const matchesFilter =
        activeFilter === "All roadmaps" ||
        (activeFilter === "In progress" &&
          roadmap.status === "In progress") ||
        (activeFilter === "Completed" &&
          roadmap.status === "Completed");

      return matchesSearch && matchesFilter;
    });
  }, [search, activeFilter]);

  const totalCompleted = roadmaps.filter(
    (roadmap) => roadmap.status === "Completed"
  ).length;

  const totalMilestones = roadmaps.reduce(
    (sum, roadmap) => sum + roadmap.total,
    0
  );

  const completedMilestones = roadmaps.reduce(
    (sum, roadmap) => sum + roadmap.completed,
    0
  );

  const averageProgress = Math.round(
    roadmaps.reduce((sum, roadmap) => sum + roadmap.progress, 0) /
      roadmaps.length
  );

  const handleOpenRoadmap = (roadmap) => {
    navigate(`/student/roadmap/${roadmap.id}`);
  };

  return (
    <div
      className="min-h-full space-y-8 pb-8"
      style={{ color: "var(--text)" }}
    >
      {/* Page heading */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
      >
        <div>
          <div
            className="mb-3 inline-flex items-center gap-2 text-sm font-semibold"
            style={{ color: "var(--brass)" }}
          >
            <Compass size={17} />
            YOUR LEARNING JOURNEY
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            My Roadmaps
          </h1>

          <p
            className="mt-3 max-w-2xl text-sm leading-6 sm:text-base"
            style={{ color: "var(--muted)" }}
          >
            Turn your goals into a clear learning path. Track milestones,
            build consistent habits, and see how far you have come.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/student/roadmap/generate")}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold shadow-sm transition hover:-translate-y-0.5"
          style={{
            backgroundColor: "var(--brass)",
            color: "#20243A",
          }}
        >
          <Plus size={18} />
          Generate roadmap
        </button>
      </motion.section>

      {/* Summary cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total roadmaps",
            value: roadmaps.length,
            note: "Learning paths created",
            icon: Layers3,
            accent: "#8C83D9",
          },
          {
            label: "In progress",
            value: roadmaps.filter((r) => r.status === "In progress").length,
            note: "Keep the momentum going",
            icon: TrendingUp,
            accent: "#35B8A0",
          },
          {
            label: "Completed",
            value: totalCompleted,
            note: "Goals already achieved",
            icon: CheckCircle2,
            accent: "#D4A65C",
          },
          {
            label: "Average progress",
            value: `${averageProgress}%`,
            note: `${completedMilestones} of ${totalMilestones} milestones`,
            icon: Target,
            accent: "#7C8FF7",
          },
        ].map((stat, index) => {
          const Icon = stat.icon;

          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              className="rounded-2xl border p-5"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="text-sm"
                  style={{ color: "var(--muted)" }}
                >
                  {stat.label}
                </span>
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{
                    color: stat.accent,
                    backgroundColor: `${stat.accent}18`,
                  }}
                >
                  <Icon size={19} />
                </span>
              </div>

              <p className="mt-4 text-3xl font-bold">{stat.value}</p>
              <p
                className="mt-1 text-xs"
                style={{ color: "var(--muted)" }}
              >
                {stat.note}
              </p>
            </motion.div>
          );
        })}
      </section>

      {/* AI roadmap banner */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-9"
        style={{
          background:
            "linear-gradient(120deg, #202640 0%, #303653 58%, #46405F 100%)",
          color: "#F7F5EF",
        }}
      >
        <div
          className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full"
          style={{ background: "rgba(199,183,126,0.12)" }}
        />
        <div
          className="pointer-events-none absolute -bottom-24 right-1/4 h-52 w-52 rounded-full"
          style={{ background: "rgba(124,143,247,0.12)" }}
        />

        <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <span
              className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold"
              style={{
                color: "#E7D8A6",
                backgroundColor: "rgba(231,216,166,0.12)",
              }}
            >
              <Sparkles size={14} />
              PERSONALIZED WITH AI
            </span>

            <h2 className="mt-4 text-2xl font-bold leading-tight sm:text-3xl">
              Have a new skill in mind?
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-white/75 sm:text-base">
              Tell EduAgent what you want to learn. Build a structured path
              with milestones that fit your current level and learning goals.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/student/roadmap/generate")}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition hover:opacity-90"
            style={{
              backgroundColor: "#D6C68E",
              color: "#20243A",
            }}
          >
            Create learning path
            <ArrowRight size={17} />
          </button>
        </div>
      </motion.section>

      {/* Search and filters */}
      <section>
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-xl font-bold">Your learning paths</h2>
            <p
              className="mt-1 text-sm"
              style={{ color: "var(--muted)" }}
            >
              Pick up where you left off or revisit a completed roadmap.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div
              className="flex items-center gap-2 rounded-xl border px-3.5 py-2.5 sm:min-w-[250px]"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              <Search size={17} style={{ color: "var(--muted)" }} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search roadmaps..."
                aria-label="Search roadmaps"
                className="w-full bg-transparent text-sm outline-none placeholder:opacity-60"
                style={{ color: "var(--text)" }}
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  style={{ color: "var(--muted)" }}
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div
              className="flex items-center gap-1.5 overflow-x-auto rounded-xl border p-1"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              <Filter
                size={15}
                className="ml-2 shrink-0"
                style={{ color: "var(--muted)" }}
              />
              {filters.map((filter) => {
                const selected = activeFilter === filter;

                return (
                  <button
                    type="button"
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className="shrink-0 rounded-lg px-3 py-2 text-xs font-semibold transition"
                    style={{
                      backgroundColor: selected
                        ? "var(--brass)"
                        : "transparent",
                      color: selected ? "#20243A" : "var(--muted)",
                    }}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Roadmap grid */}
        {filteredRoadmaps.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-3">
            {filteredRoadmaps.map((roadmap, index) => (
              <RoadmapCard
                key={roadmap.id}
                roadmap={roadmap}
                index={index}
                onOpen={handleOpenRoadmap}
              />
            ))}
          </div>
        ) : (
          <div
            className="mt-6 rounded-2xl border px-5 py-14 text-center"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <Search
              size={30}
              className="mx-auto"
              style={{ color: "var(--muted)" }}
            />
            <h3 className="mt-4 text-lg font-bold">No roadmaps found</h3>
            <p
              className="mx-auto mt-2 max-w-sm text-sm"
              style={{ color: "var(--muted)" }}
            >
              Try another search or change the selected filter to find your
              learning paths.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveFilter("All roadmaps");
              }}
              className="mt-4 rounded-xl px-4 py-2 text-sm font-semibold"
              style={{
                backgroundColor: "var(--surface-soft)",
                color: "var(--text)",
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      {/* Helpful note */}
      <div
        className="flex items-start gap-3 rounded-2xl border p-4"
        style={{
          backgroundColor: "var(--surface-soft)",
          borderColor: "var(--border)",
        }}
      >
        <div
          className="mt-0.5 rounded-lg p-2"
          style={{
            color: "var(--brass)",
            backgroundColor: "var(--surface)",
          }}
        >
          <Sparkles size={18} />
        </div>
        <div>
          <p className="text-sm font-semibold">A note about your progress</p>
          <p
            className="mt-1 text-sm leading-6"
            style={{ color: "var(--muted)" }}
          >
            These roadmaps currently use sample data for frontend development.
            Progress will need to be loaded from your backend when the roadmap
            API is connected.
          </p>
        </div>
      </div>
    </div>
  );
}
