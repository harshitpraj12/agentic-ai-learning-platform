
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft, ArrowRight, Award, BookOpen, CheckCircle2, Clock3,
  Code2, Filter, RotateCcw, Search, Sparkles, Target, Trophy, XCircle
} from "lucide-react";

const quizzes = [
  {
    id: "java",
    title: "Java & OOP Concepts",
    category: "Programming",
    level: "Intermediate",
    duration: "10 min",
    color: "#d98a68",
    description: "Practice classes, inheritance, polymorphism, and Java fundamentals.",
    questions: [
      { q: "Which keyword prevents a Java class from being extended?", options: ["static", "private", "final", "abstract"], answer: 2, explanation: "A final class cannot be subclassed." },
      { q: "Which concept bundles data and methods while controlling access?", options: ["Inheritance", "Encapsulation", "Compilation", "Recursion"], answer: 1, explanation: "Encapsulation controls access to an object's internal state." },
      { q: "Which type stores true or false in Java?", options: ["bool", "boolean", "bit", "binary"], answer: 1, explanation: "Java uses the primitive type boolean." },
      { q: "Method overloading is generally resolved at:", options: ["Compile time", "Run time only", "Deployment", "Shutdown"], answer: 0, explanation: "The compiler resolves overloaded methods from their signatures." },
      { q: "Which keyword creates an object in Java?", options: ["this", "class", "new", "make"], answer: 2, explanation: "The new keyword creates an object." }
    ]
  },
  {
    id: "javascript",
    title: "JavaScript Fundamentals",
    category: "Web Development",
    level: "Beginner",
    duration: "8 min",
    color: "#c9a443",
    description: "Test variables, functions, arrays, and modern JavaScript.",
    questions: [
      { q: "Which keyword declares a block-scoped variable that can be reassigned?", options: ["const", "let", "static", "define"], answer: 1, explanation: "let declares a reassignable block-scoped variable." },
      { q: "What does typeof [] return?", options: ["array", "list", "object", "undefined"], answer: 2, explanation: "JavaScript arrays are objects." },
      { q: "Which method transforms each array element into a new array?", options: ["forEach()", "map()", "find()", "push()"], answer: 1, explanation: "map returns a new array containing callback results." },
      { q: "Which value represents an intentional absence of a value?", options: ["NaN", "false", "null", "0"], answer: 2, explanation: "null commonly represents an intentional absence of a value." },
      { q: "Which is valid arrow function syntax?", options: ["function => {}", "() => {}", "-> {}", "func := {}"], answer: 1, explanation: "Arrow functions use the => syntax." }
    ]
  },
  {
    id: "dsa",
    title: "DSA & Complexity",
    category: "Computer Science",
    level: "Intermediate",
    duration: "12 min",
    color: "#58a69a",
    description: "Review data structures, algorithms, and Big-O notation.",
    questions: [
      { q: "What is binary search complexity on a sorted array?", options: ["O(n)", "O(log n)", "O(n²)", "O(1) always"], answer: 1, explanation: "Binary search halves the search space on each step." },
      { q: "Which data structure follows FIFO?", options: ["Stack", "Tree", "Queue", "Heap"], answer: 2, explanation: "A queue processes the first inserted item first." },
      { q: "What is linear search's worst-case complexity?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], answer: 2, explanation: "Every element may need to be checked." },
      { q: "Which traversal visits left, root, then right?", options: ["Preorder", "Inorder", "Postorder", "Level order"], answer: 1, explanation: "Inorder traversal visits the left subtree, root, and right subtree." },
      { q: "Which structure manages function calls?", options: ["Queue", "Stack", "Graph", "Hash table"], answer: 1, explanation: "Function calls are managed through a call stack." }
    ]
  },
  {
    id: "sql",
    title: "SQL Essentials",
    category: "Databases",
    level: "Beginner",
    duration: "8 min",
    color: "#8290d5",
    description: "Practice queries, filtering, sorting, and aggregate functions.",
    questions: [
      { q: "Which SQL statement retrieves data?", options: ["GET", "FETCH ALL", "SELECT", "OPEN"], answer: 2, explanation: "SELECT retrieves data from tables." },
      { q: "Which clause filters rows before grouping?", options: ["ORDER BY", "WHERE", "HAVING", "GROUP BY"], answer: 1, explanation: "WHERE filters rows before grouping." },
      { q: "Which function counts rows?", options: ["SUM()", "TOTAL()", "COUNT()", "NUMBER()"], answer: 2, explanation: "COUNT() counts rows or non-null values, depending on its argument." },
      { q: "Which clause sorts query results?", options: ["SORT", "ORDER BY", "ARRANGE", "GROUP BY"], answer: 1, explanation: "ORDER BY sorts the result set." },
      { q: "Which key uniquely identifies a table row?", options: ["Foreign key", "Primary key", "Alias", "View"], answer: 1, explanation: "A primary key uniquely identifies each row." }
    ]
  },
  {
    id: "ai",
    title: "AI & Machine Learning",
    category: "Artificial Intelligence",
    level: "Advanced",
    duration: "15 min",
    color: "#9b7ed0",
    description: "Explore model training, evaluation, and AI fundamentals.",
    questions: [
      { q: "What is a validation dataset commonly used for?", options: ["Training weights directly", "Tuning model choices", "Replacing all test data", "Storing logs"], answer: 1, explanation: "Validation data helps tune hyperparameters and compare models." },
      { q: "What does overfitting mean?", options: ["Great generalization", "Learning training details but generalizing poorly", "No training data", "No model parameters"], answer: 1, explanation: "An overfit model performs poorly on unseen data." },
      { q: "Which metric balances precision and recall?", options: ["F1 score", "File size", "Epoch count", "Learning rate"], answer: 0, explanation: "F1 is the harmonic mean of precision and recall." },
      { q: "Supervised learning uses examples with:", options: ["Only unlabeled inputs", "Target labels", "Only predictions", "No inputs"], answer: 1, explanation: "Supervised examples include inputs paired with target labels." },
      { q: "What is an epoch?", options: ["One complete pass through training data", "A model parameter", "A label type", "A deployment server"], answer: 0, explanation: "An epoch is one complete pass through the training dataset." }
    ]
  }
];

const topics = [
  "All Topics", "Programming", "Web Development",
  "Artificial Intelligence", "Databases", "Computer Science"
];
const levels = ["All Levels", "Beginner", "Intermediate", "Advanced"];
const initialAttempts = [
  { id: 1, title: "HTML & CSS Quick Check", score: 80, date: "Yesterday" },
  { id: 2, title: "Python Fundamentals", score: 60, date: "2 days ago" },
  { id: 3, title: "Database Basics", score: 90, date: "Last week" }
];

function FilterPill({ active, onClick, children }) {
  return (
    <button onClick={onClick} className="whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-semibold transition"
      style={{
        background: active ? "var(--brass)" : "var(--surface)",
        color: active ? "#fff" : "var(--muted)",
        borderColor: active ? "var(--brass)" : "var(--border)"
      }}>
      {children}
    </button>
  );
}

export default function QuizzesPage() {
  const [search, setSearch] = useState("");
  const [topic, setTopic] = useState("All Topics");
  const [level, setLevel] = useState("All Levels");
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [attempts, setAttempts] = useState(initialAttempts);

  const filtered = useMemo(() => quizzes.filter((quiz) =>
    `${quiz.title} ${quiz.description} ${quiz.category}`.toLowerCase().includes(search.toLowerCase()) &&
    (topic === "All Topics" || quiz.category === topic) &&
    (level === "All Levels" || quiz.level === level)
  ), [search, topic, level]);

  const cardStyle = { background: "var(--surface)", borderColor: "var(--border)" };
  const mutedStyle = { color: "var(--muted)" };

  function startQuiz(quiz) {
    setActiveQuiz(quiz);
    setQuestionIndex(0);
    setAnswers({});
    setResult(null);
  }

  function submitQuiz() {
    const correct = activeQuiz.questions.filter((q, i) => answers[i] === q.answer).length;
    const score = Math.round((correct / activeQuiz.questions.length) * 100);
    setResult({ correct, total: activeQuiz.questions.length, score });
    setAttempts((old) => [
      { id: Date.now(), title: activeQuiz.title, score, date: "Just now" },
      ...old
    ].slice(0, 6));
  }

  if (activeQuiz && result) {
    return (
      <div className="mx-auto max-w-3xl space-y-5 pb-10">
        <button onClick={() => setActiveQuiz(null)} className="inline-flex items-center gap-2 text-sm" style={mutedStyle}>
          <ArrowLeft size={16} /> Back to quizzes
        </button>
        <section className="rounded-3xl border p-7 text-center sm:p-10" style={cardStyle}>
          <Trophy size={42} className="mx-auto" style={{ color: "var(--brass)" }} />
          <p className="mt-4 text-xs font-bold uppercase tracking-[.2em]" style={mutedStyle}>Quiz completed</p>
          <h1 className="mt-2 text-4xl font-semibold" style={{ color: "var(--text)" }}>{result.score}%</h1>
          <p className="mt-2 text-sm" style={mutedStyle}>
            {result.correct} of {result.total} answers correct in {activeQuiz.title}.
          </p>
          <div className="mx-auto mt-6 h-2 max-w-sm overflow-hidden rounded-full" style={{ background: "var(--surface-soft)" }}>
            <div className="h-full rounded-full" style={{ width: `${result.score}%`, background: "var(--brass)" }} />
          </div>
          <p className="mt-5 text-sm" style={{ color: "var(--text)" }}>
            {result.score >= 80 ? "Excellent work! Keep building on this progress." : result.score >= 60 ? "Good effort. Review the explanations and try again." : "Keep practicing. Review the answers and give it another try."}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button onClick={() => startQuiz(activeQuiz)} className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white" style={{ background: "var(--ink)" }}>
              <RotateCcw size={16} /> Retake quiz
            </button>
            <button onClick={() => setActiveQuiz(null)} className="rounded-xl border px-5 py-3 text-sm font-semibold" style={{ borderColor: "var(--border)", color: "var(--text)" }}>
              Browse quizzes
            </button>
          </div>
        </section>
        <h2 className="text-lg font-semibold" style={{ color: "var(--text)" }}>Answer review</h2>
        {activeQuiz.questions.map((q, i) => {
          const correct = answers[i] === q.answer;
          return (
            <div key={q.q} className="rounded-2xl border p-5" style={cardStyle}>
              <div className="flex items-start gap-3">
                {correct
                  ? <CheckCircle2 size={19} color="#3d9b79" />
                  : <XCircle size={19} color="#d36d6d" />}
                <div>
                  <p className="font-semibold" style={{ color: "var(--text)" }}>{i + 1}. {q.q}</p>
                  <p className="mt-2 text-sm" style={mutedStyle}>Your answer: {answers[i] === undefined ? "Not answered" : q.options[answers[i]]}</p>
                  <p className="mt-1 text-sm" style={{ color: "#3d9b79" }}>Correct answer: {q.options[q.answer]}</p>
                  <p className="mt-2 text-sm" style={mutedStyle}>{q.explanation}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  if (activeQuiz) {
    const question = activeQuiz.questions[questionIndex];
    const selected = answers[questionIndex];
    const lastQuestion = questionIndex === activeQuiz.questions.length - 1;

    return (
      <div className="mx-auto max-w-3xl space-y-5 pb-10">
        <button onClick={() => setActiveQuiz(null)} className="inline-flex items-center gap-2 text-sm" style={mutedStyle}>
          <ArrowLeft size={16} /> Exit quiz
        </button>
        <section className="rounded-3xl border p-6 sm:p-8" style={cardStyle}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest" style={mutedStyle}>Knowledge check</p>
              <h1 className="mt-1 text-xl font-semibold" style={{ color: "var(--text)" }}>{activeQuiz.title}</h1>
            </div>
            <span className="rounded-full px-3 py-1.5 text-xs" style={{ background: "var(--surface-soft)", color: "var(--muted)" }}>
              Question {questionIndex + 1} of {activeQuiz.questions.length}
            </span>
          </div>
          <div className="mt-6 h-1.5 overflow-hidden rounded-full" style={{ background: "var(--surface-soft)" }}>
            <div className="h-full rounded-full transition-all" style={{ width: `${((questionIndex + 1) / activeQuiz.questions.length) * 100}%`, background: "var(--brass)" }} />
          </div>
          <h2 className="mt-8 text-xl font-semibold leading-relaxed" style={{ color: "var(--text)" }}>{question.q}</h2>
          <div className="mt-5 space-y-3">
            {question.options.map((option, i) => (
              <button key={option} onClick={() => setAnswers((old) => ({ ...old, [questionIndex]: i }))}
                className="flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition"
                style={{
                  borderColor: selected === i ? "var(--brass)" : "var(--border)",
                  background: selected === i ? "var(--surface-soft)" : "var(--surface)",
                  color: "var(--text)"
                }}>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-bold"
                  style={{ borderColor: selected === i ? "var(--brass)" : "var(--border)", color: selected === i ? "var(--brass)" : "var(--muted)" }}>
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="text-sm font-medium">{option}</span>
                {selected === i && <CheckCircle2 className="ml-auto" size={18} color="var(--brass)" />}
              </button>
            ))}
          </div>
          <div className="mt-8 flex items-center justify-between gap-3">
            <button disabled={questionIndex === 0} onClick={() => setQuestionIndex((i) => i - 1)}
              className="inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm disabled:opacity-40"
              style={{ borderColor: "var(--border)", color: "var(--text)" }}>
              <ArrowLeft size={16} /> Previous
            </button>
            {lastQuestion
              ? <button onClick={submitQuiz} className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white" style={{ background: "var(--ink)" }}>Submit quiz <CheckCircle2 size={16} /></button>
              : <button onClick={() => setQuestionIndex((i) => i + 1)} className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white" style={{ background: "var(--ink)" }}>Next question <ArrowRight size={16} /></button>}
          </div>
        </section>
      </div>
    );
  }

  const average = Math.round(attempts.reduce((sum, a) => sum + a.score, 0) / Math.max(attempts.length, 1));
  const best = Math.max(...attempts.map((a) => a.score), 0);

  return (
    <div className="space-y-8 pb-10">
      <motion.header initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold" style={{ borderColor: "var(--border)", color: "var(--brass)", background: "var(--surface)" }}>
            <Sparkles size={14} /> Practice with purpose
          </div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--text)" }}>Quizzes & assessments</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 sm:text-base" style={mutedStyle}>
            Turn what you learn into lasting knowledge with short, focused practice sessions.
          </p>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border px-4 py-3" style={cardStyle}>
          <Award size={24} style={{ color: "var(--brass)" }} />
          <div><p className="text-xs" style={mutedStyle}>Attempts recorded</p><p className="text-xl font-semibold" style={{ color: "var(--text)" }}>{attempts.length}</p></div>
        </div>
      </motion.header>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Quizzes available", value: quizzes.length, sub: "Across five learning topics", Icon: BookOpen },
          { label: "Average recent score", value: `${average}%`, sub: "Based on recorded attempts", Icon: Target },
          { label: "Best recent score", value: `${best}%`, sub: "Keep building your skills", Icon: Trophy }
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="rounded-2xl border p-5" style={cardStyle}>
            <div className="flex items-center justify-between"><span className="text-sm" style={mutedStyle}>{stat.label}</span><stat.Icon size={19} color="var(--brass)" /></div>
            <p className="mt-3 text-3xl font-semibold" style={{ color: "var(--text)" }}>{stat.value}</p>
            <p className="mt-1 text-xs" style={mutedStyle}>{stat.sub}</p>
          </motion.div>
        ))}
      </div>

      <section className="rounded-3xl border p-5 sm:p-6" style={cardStyle}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div><h2 className="text-lg font-semibold" style={{ color: "var(--text)" }}>Explore quizzes</h2><p className="mt-1 text-sm" style={mutedStyle}>Choose a topic and challenge yourself.</p></div>
          <div className="relative w-full lg:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2" size={17} style={mutedStyle} />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search quizzes..."
              className="w-full rounded-xl border py-3 pl-10 pr-4 text-sm outline-none focus:ring-2"
              style={{ borderColor: "var(--border)", background: "var(--surface-soft)", color: "var(--text)" }} />
          </div>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-2"><Filter size={15} style={mutedStyle} />{topics.map((item) => <FilterPill key={item} active={topic === item} onClick={() => setTopic(item)}>{item}</FilterPill>)}</div>
        <div className="mt-3 flex flex-wrap gap-2">{levels.map((item) => <FilterPill key={item} active={level === item} onClick={() => setLevel(item)}>{item}</FilterPill>)}</div>

        {filtered.length ? (
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((quiz, i) => (
              <motion.article key={quiz.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} whileHover={{ y: -3 }} className="flex flex-col rounded-2xl border p-5" style={cardStyle}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ background: `${quiz.color}20`, color: quiz.color }}><Code2 size={23} /></div>
                  <span className="rounded-full px-2.5 py-1 text-[11px] font-semibold" style={{ background: "var(--surface-soft)", color: "var(--muted)" }}>{quiz.level}</span>
                </div>
                <p className="mt-4 text-[11px] font-bold uppercase tracking-widest" style={{ color: "var(--brass)" }}>{quiz.category}</p>
                <h3 className="mt-1 text-lg font-semibold" style={{ color: "var(--text)" }}>{quiz.title}</h3>
                <p className="mt-2 min-h-[42px] text-sm leading-6" style={mutedStyle}>{quiz.description}</p>
                <div className="mt-5 flex items-center gap-4 border-t pt-4 text-xs" style={{ borderColor: "var(--border)", color: "var(--muted)" }}>
                  <span className="inline-flex items-center gap-1.5"><BookOpen size={14} /> {quiz.questions.length} questions</span>
                  <span className="inline-flex items-center gap-1.5"><Clock3 size={14} /> {quiz.duration}</span>
                </div>
                <button onClick={() => startQuiz(quiz)} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white hover:opacity-90" style={{ background: "var(--ink)" }}>
                  Start quiz <ArrowRight size={16} />
                </button>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="py-14 text-center">
            <Search size={28} className="mx-auto" style={mutedStyle} />
            <p className="mt-3 font-semibold" style={{ color: "var(--text)" }}>No quizzes found</p>
            <p className="mt-1 text-sm" style={mutedStyle}>Try another search or change the filters.</p>
            <button onClick={() => { setSearch(""); setTopic("All Topics"); setLevel("All Levels"); }} className="mt-4 text-sm font-semibold" style={{ color: "var(--brass)" }}>Clear filters</button>
          </div>
        )}
      </section>

      <section className="rounded-3xl border p-5 sm:p-6" style={cardStyle}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div><h2 className="text-lg font-semibold" style={{ color: "var(--text)" }}>Recent attempts</h2><p className="mt-1 text-sm" style={mutedStyle}>Your latest practice sessions.</p></div>
          <span className="text-xs" style={mutedStyle}>Demo data · session only</span>
        </div>
        <div className="mt-5 space-y-3">
          {attempts.slice(0, 5).map((attempt) => (
            <div key={attempt.id} className="flex flex-wrap items-center gap-3 rounded-2xl p-3 sm:p-4" style={{ background: "var(--surface-soft)" }}>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: "var(--surface)", color: "var(--brass)" }}><Award size={19} /></div>
              <div className="min-w-[140px] flex-1"><p className="text-sm font-semibold" style={{ color: "var(--text)" }}>{attempt.title}</p><p className="mt-1 text-xs" style={mutedStyle}>{attempt.date}</p></div>
              <div className="text-right"><p className="text-sm font-bold" style={{ color: attempt.score >= 70 ? "#3d9b79" : "#c58a4a" }}>{attempt.score}%</p><p className="text-[11px]" style={mutedStyle}>{attempt.score >= 70 ? "On track" : "Keep practicing"}</p></div>
            </div>
          ))}
        </div>
      </section>
      <p className="text-xs leading-5" style={mutedStyle}>This page currently uses sample questions and in-memory attempt history. Connect your quiz API to load real assessments and persist results.</p>
    </div>
  );
}
