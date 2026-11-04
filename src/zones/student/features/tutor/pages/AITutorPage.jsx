
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  BookOpen,
  Bot,
  Check,
  ChevronDown,
  Code2,
  Copy,
  GraduationCap,
  Lightbulb,
  Menu,
  MessageCircle,
  MoreHorizontal,
  Plus,
  Search,
  Send,
  Sparkles,
  StopCircle,
  Trash2,
  UserRound,
  WandSparkles,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const suggestions = [
  {
    icon: Code2,
    title: "Explain a coding concept",
    prompt: "Explain object-oriented programming in Java with simple examples.",
    color: "#8B96F7",
  },
  {
    icon: BookOpen,
    title: "Help me understand",
    prompt: "Explain recursion step by step and show a simple example.",
    color: "#35B8A0",
  },
  {
    icon: GraduationCap,
    title: "Prepare for interviews",
    prompt: "Give me a beginner-friendly Java interview question with its explanation.",
    color: "#D4A65C",
  },
  {
    icon: Lightbulb,
    title: "Create a study plan",
    prompt: "Create a practical 7-day study plan for learning data structures.",
    color: "#B18AE8",
  },
];

const starterMessages = [
  {
    id: 1,
    role: "assistant",
    content:
      "Hi! I'm your EduAgent AI Tutor. I can help you understand concepts, practise problems, debug code, and plan your learning. What would you like to work on today?",
  },
];

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function getDemoReply(question) {
  const normalized = question.toLowerCase();

  if (normalized.includes("recursion")) {
    return `## Understanding recursion

Recursion is a technique in which a function calls itself to solve a smaller version of the same problem.

**Two important parts:**

1. **Base case:** The condition that stops the recursive calls.
2. **Recursive case:** The part where the function calls itself with a smaller input.

### Java example

\`\`\`java
static int factorial(int n) {
    if (n <= 1) return 1; // Base case
    return n * factorial(n - 1);
}
\`\`\`

For \`factorial(4)\`, the calls reduce the problem to \`4 × 3 × 2 × 1\`, giving **24**.

**Try this:** What would the base case be for a recursive function that sums numbers from 1 to n?`;
  }

  if (
    normalized.includes("java") ||
    normalized.includes("programming") ||
    normalized.includes("object-oriented") ||
    normalized.includes("oops")
  ) {
    return `## Let's break it down

Java is an object-oriented programming language. One useful way to understand a new concept is to connect it to a small example.

**A simple learning approach:**

1. Understand the definition in your own words.
2. Study a small Java example.
3. Trace the program line by line.
4. Change the example and predict the result.
5. Solve one problem without looking at the solution.

### Example

\`\`\`java
class Student {
    String name;

    Student(String name) {
        this.name = name;
    }
}
\`\`\`

Here, \`Student\` defines a class, and each object can hold its own name.

This is a **demo response**, not a live AI-generated answer. Connect your AI service to receive tailored explanations and follow-up answers.`;
  }

  if (
    normalized.includes("plan") ||
    normalized.includes("study") ||
    normalized.includes("roadmap")
  ) {
    return `## A practical study routine

Here is a sample routine you can adapt to your schedule.

- **10 minutes:** Review what you learned previously.
- **25 minutes:** Learn one new concept.
- **20 minutes:** Practise a problem or build something small.
- **5 minutes:** Write down what you understood and what remains unclear.

### Make your progress measurable

At the end of each session, record:
- The concept you studied.
- One problem you solved.
- One question you still have.

This is a sample plan. Your connected EduAgent service can eventually personalize the schedule using your roadmap and progress data.`;
  }

  if (
    normalized.includes("interview") ||
    normalized.includes("question")
  ) {
    return `## Practice question

**Question:** What is the difference between an array and a linked list?

Take a moment to think about these aspects:

1. How are elements stored?
2. How do you access an element by index?
3. How expensive can insertion be?
4. What extra memory might be required?

**Interview tip:** Explain the trade-offs rather than saying one data structure is always better.

Try answering in your own words, and then compare your answer with a reference solution. This is a demonstration response; a live AI model is not connected yet.`;
  }

  return `## Let's work through your question

A useful way to approach this topic is to divide it into three parts:

1. **Understand:** Define the key concept in simple language.
2. **Explore:** Walk through a small example step by step.
3. **Practise:** Apply it to a short exercise and check your reasoning.

Your question was:

> ${question}

The chat interface is working, but this is a placeholder response rather than an answer generated by an AI model. Once the AI API is connected, EduAgent can generate an explanation specific to your question and support follow-up conversation.`;
}

function MessageContent({ content }) {
  const blocks = content.split(/(```[\s\S]*?```)/g);

  return (
    <div className="space-y-3 text-sm leading-7">
      {blocks.map((block, index) => {
        if (block.startsWith("```") && block.endsWith("```")) {
          const lines = block.split("\n");
          const language = lines[0].replace("```", "").trim();
          const code = lines.slice(1, -1).join("\n");

          return (
            <div
              key={index}
              className="overflow-hidden rounded-xl border"
              style={{
                backgroundColor: "var(--surface-soft)",
                borderColor: "var(--border)",
              }}
            >
              <div
                className="flex items-center justify-between border-b px-4 py-2 text-xs"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--muted)",
                }}
              >
                <span>{language || "Code"}</span>
                <button
                  type="button"
                  onClick={() => {
                    if (navigator.clipboard?.writeText) {
                      navigator.clipboard.writeText(code).catch(() => {});
                    }
                  }}
                  className="inline-flex items-center gap-1.5 hover:opacity-70"
                >
                  <Copy size={13} />
                  Copy code
                </button>
              </div>
              <pre className="overflow-x-auto p-4 text-xs leading-6">
                <code>{code}</code>
              </pre>
            </div>
          );
        }

        return (
          <div key={index} className="whitespace-pre-wrap break-words">
            {block.split("\n").map((line, lineIndex) => {
              if (line.startsWith("## ")) {
                return (
                  <h3
                    key={lineIndex}
                    className="mb-2 mt-1 text-base font-bold"
                  >
                    {line.slice(3)}
                  </h3>
                );
              }

              if (line.startsWith("### ")) {
                return (
                  <h4
                    key={lineIndex}
                    className="mb-1 mt-2 font-bold"
                  >
                    {line.slice(4)}
                  </h4>
                );
              }

              if (line.startsWith("> ")) {
                return (
                  <blockquote
                    key={lineIndex}
                    className="border-l-2 pl-3 italic"
                    style={{
                      borderColor: "var(--brass)",
                      color: "var(--muted)",
                    }}
                  >
                    {line.slice(2)}
                  </blockquote>
                );
              }

              if (/^\d+\.\s/.test(line)) {
                return (
                  <p key={lineIndex} className="pl-2">
                    {line}
                  </p>
                );
              }

              if (line.startsWith("- ")) {
                return (
                  <p key={lineIndex} className="pl-2">
                    <span style={{ color: "var(--brass)" }}>• </span>
                    {line.slice(2)}
                  </p>
                );
              }

              if (!line.trim()) return <div key={lineIndex} className="h-1" />;

              return <p key={lineIndex}>{line}</p>;
            })}
          </div>
        );
      })}
    </div>
  );
}

export default function AITutorPage() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState(starterMessages);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [conversations, setConversations] = useState([]);
  const [searchHistory, setSearchHistory] = useState("");
  const [copiedMessage, setCopiedMessage] = useState(null);
  const [showMenu, setShowMenu] = useState(false);

  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking]);

  const hasUserMessages = messages.some((message) => message.role === "user");

  const handleSend = (text = input) => {
    const question = text.trim();

    if (!question || isThinking) return;

    const userMessage = {
      id: createId(),
      role: "user",
      content: question,
    };

    setMessages((current) => [...current, userMessage]);
    setInput("");
    setIsThinking(true);
    setShowMenu(false);

    // Demo-only reply. Replace this with the connected AI API call.
    window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        {
          id: createId(),
          role: "assistant",
          content: getDemoReply(question),
        },
      ]);
      setIsThinking(false);
    }, 650);
  };

  const startNewChat = () => {
    if (hasUserMessages) {
      const firstUserMessage = messages.find(
        (message) => message.role === "user"
      );

      setConversations((current) => [
        {
          id: createId(),
          title: firstUserMessage?.content.slice(0, 52) || "Previous chat",
          messages,
        },
        ...current,
      ]);
    }

    setMessages(starterMessages);
    setInput("");
    setIsThinking(false);
    setShowHistory(false);
  };

  const openConversation = (conversation) => {
    setMessages(conversation.messages);
    setShowHistory(false);
    setInput("");
  };

  const handleCopyMessage = async (message) => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopiedMessage(message.id);
      window.setTimeout(() => setCopiedMessage(null), 1500);
    } catch {
      setCopiedMessage(null);
    }
  };

  const filteredConversations = conversations.filter((conversation) =>
    conversation.title.toLowerCase().includes(searchHistory.toLowerCase())
  );

  return (
    <div
      className="flex min-h-[calc(100vh-8rem)] flex-col gap-5 pb-6 xl:flex-row"
      style={{ color: "var(--text)" }}
    >
      {/* Conversation history */}
      {showHistory && (
        <div
          className="fixed inset-0 z-40 bg-black/40 xl:hidden"
          onClick={() => setShowHistory(false)}
        />
      )}

      <aside
        className={`${
          showHistory ? "translate-x-0" : "-translate-x-full"
        } fixed inset-y-0 left-0 z-50 flex w-[290px] flex-col border-r p-4 transition-transform duration-200 xl:static xl:z-auto xl:w-[260px] xl:translate-x-0 xl:rounded-2xl xl:border xl:p-4`}
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl"
              style={{
                backgroundColor: "var(--surface-soft)",
                color: "var(--brass)",
              }}
            >
              <MessageCircle size={18} />
            </div>
            <h2 className="font-bold">Conversations</h2>
          </div>
          <button
            type="button"
            onClick={() => setShowHistory(false)}
            className="rounded-lg p-2 xl:hidden"
            aria-label="Close conversation history"
          >
            <X size={18} />
          </button>
        </div>

        <button
          type="button"
          onClick={startNewChat}
          className="mt-5 flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition hover:opacity-90"
          style={{ backgroundColor: "var(--brass)", color: "#20243A" }}
        >
          <Plus size={17} />
          New conversation
        </button>

        <div
          className="mt-5 flex items-center gap-2 rounded-xl border px-3 py-2.5"
          style={{
            backgroundColor: "var(--surface-soft)",
            borderColor: "var(--border)",
          }}
        >
          <Search size={15} style={{ color: "var(--muted)" }} />
          <input
            value={searchHistory}
            onChange={(event) => setSearchHistory(event.target.value)}
            placeholder="Search history..."
            className="w-full bg-transparent text-sm outline-none"
            style={{ color: "var(--text)" }}
          />
        </div>

        <p
          className="mb-3 mt-6 text-xs font-semibold uppercase tracking-wider"
          style={{ color: "var(--muted)" }}
        >
          Recent conversations
        </p>

        <div className="flex-1 space-y-1 overflow-y-auto">
          {filteredConversations.length ? (
            filteredConversations.map((conversation) => (
              <button
                type="button"
                key={conversation.id}
                onClick={() => openConversation(conversation)}
                className="flex w-full items-start gap-3 rounded-xl p-3 text-left transition hover:opacity-80"
                style={{ backgroundColor: "var(--surface-soft)" }}
              >
                <MessageCircle
                  size={16}
                  className="mt-0.5 shrink-0"
                  style={{ color: "var(--muted)" }}
                />
                <span className="text-sm leading-5">{conversation.title}</span>
              </button>
            ))
          ) : (
            <div className="px-2 py-5 text-center">
              <MessageCircle
                size={23}
                className="mx-auto"
                style={{ color: "var(--muted)" }}
              />
              <p className="mt-3 text-sm" style={{ color: "var(--muted)" }}>
                {searchHistory
                  ? "No matching conversations."
                  : "Your saved conversations will appear here."}
              </p>
            </div>
          )}
        </div>

        <div
          className="mt-4 rounded-xl border p-3"
          style={{
            backgroundColor: "var(--surface-soft)",
            borderColor: "var(--border)",
          }}
        >
          <div className="flex items-center gap-2">
            <Sparkles size={16} style={{ color: "var(--brass)" }} />
            <span className="text-sm font-semibold">EduAgent Tutor</span>
          </div>
          <p
            className="mt-2 text-xs leading-5"
            style={{ color: "var(--muted)" }}
          >
            Demo mode · AI service not connected
          </p>
        </div>
      </aside>

      {/* Main chat */}
      <section
        className="flex min-h-[700px] min-w-0 flex-1 flex-col overflow-hidden rounded-2xl border"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        {/* Chat header */}
        <header
          className="flex items-center justify-between gap-3 border-b px-4 py-4 sm:px-6"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setShowHistory(true)}
              className="rounded-lg p-2 xl:hidden"
              aria-label="Open conversation history"
            >
              <Menu size={19} />
            </button>

            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
              style={{
                backgroundColor: "var(--surface-soft)",
                color: "var(--brass)",
              }}
            >
              <Bot size={23} />
            </div>

            <div className="min-w-0">
              <h1 className="truncate text-base font-bold sm:text-lg">
                AI Learning Tutor
              </h1>
              <div className="mt-1 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-amber-500" />
                <span className="text-xs" style={{ color: "var(--muted)" }}>
                  Demo mode
                </span>
              </div>
            </div>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowMenu((current) => !current)}
              className="rounded-xl p-2 transition hover:opacity-70"
              aria-label="Chat options"
            >
              <MoreHorizontal size={21} />
            </button>

            {showMenu && (
              <div
                className="absolute right-0 top-11 z-20 w-48 rounded-xl border p-1.5 shadow-lg"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border)",
                }}
              >
                <button
                  type="button"
                  onClick={startNewChat}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm hover:opacity-70"
                >
                  <Plus size={15} />
                  New conversation
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMessages(starterMessages);
                    setShowMenu(false);
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm hover:opacity-70"
                >
                  <Trash2 size={15} />
                  Clear current chat
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
          {!hasUserMessages && (
            <div className="mx-auto max-w-3xl py-5 sm:py-10">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
              >
                <div
                  className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl"
                  style={{
                    backgroundColor: "var(--surface-soft)",
                    color: "var(--brass)",
                  }}
                >
                  <WandSparkles size={29} />
                </div>

                <h2 className="mt-5 text-2xl font-bold sm:text-3xl">
                  What shall we learn today?
                </h2>
                <p
                  className="mx-auto mt-3 max-w-lg text-sm leading-6 sm:text-base"
                  style={{ color: "var(--muted)" }}
                >
                  Ask a question, explore a difficult concept, or practise a
                  skill with your personal learning assistant.
                </p>
              </motion.div>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {suggestions.map((suggestion, index) => {
                  const Icon = suggestion.icon;

                  return (
                    <motion.button
                      key={suggestion.title}
                      type="button"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.07 }}
                      onClick={() => handleSend(suggestion.prompt)}
                      className="rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md sm:p-5"
                      style={{
                        backgroundColor: "var(--surface)",
                        borderColor: "var(--border)",
                      }}
                    >
                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-xl"
                        style={{
                          color: suggestion.color,
                          backgroundColor: `${suggestion.color}18`,
                        }}
                      >
                        <Icon size={20} />
                      </div>
                      <h3 className="mt-4 text-sm font-bold">
                        {suggestion.title}
                      </h3>
                      <p
                        className="mt-2 text-xs leading-5"
                        style={{ color: "var(--muted)" }}
                      >
                        {suggestion.prompt}
                      </p>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mx-auto max-w-3xl space-y-6">
            {messages.map((message) => {
              const isUser = message.role === "user";

              return (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 ${
                    isUser ? "justify-end" : "justify-start"
                  }`}
                >
                  {!isUser && (
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: "var(--surface-soft)",
                        color: "var(--brass)",
                      }}
                    >
                      <Bot size={19} />
                    </div>
                  )}

                  <div
                    className={`min-w-0 max-w-[88%] sm:max-w-[82%] ${
                      isUser
                        ? "rounded-2xl rounded-tr-sm px-4 py-3"
                        : "py-1"
                    }`}
                    style={
                      isUser
                        ? {
                            backgroundColor: "var(--surface-soft)",
                            color: "var(--text)",
                          }
                        : { color: "var(--text)" }
                    }
                  >
                    {isUser ? (
                      <p className="whitespace-pre-wrap break-words text-sm leading-6">
                        {message.content}
                      </p>
                    ) : (
                      <>
                        <MessageContent content={message.content} />
                        <button
                          type="button"
                          onClick={() => handleCopyMessage(message)}
                          className="mt-3 inline-flex items-center gap-1.5 text-xs transition hover:opacity-70"
                          style={{ color: "var(--muted)" }}
                        >
                          {copiedMessage === message.id ? (
                            <>
                              <Check size={13} />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy size={13} />
                              Copy response
                            </>
                          )}
                        </button>
                      </>
                    )}
                  </div>

                  {isUser && (
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: "var(--brass)",
                        color: "#20243A",
                      }}
                    >
                      <UserRound size={18} />
                    </div>
                  )}
                </motion.div>
              );
            })}

            {isThinking && (
              <div className="flex items-center gap-3">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: "var(--surface-soft)",
                    color: "var(--brass)",
                  }}
                >
                  <Bot size={19} />
                </div>
                <div
                  className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm"
                  style={{
                    backgroundColor: "var(--surface-soft)",
                    color: "var(--muted)",
                  }}
                >
                  <span className="animate-pulse">Preparing demo response</span>
                  <span className="flex gap-1">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:120ms]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:240ms]" />
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Composer */}
        <footer
          className="border-t p-4 sm:p-5"
          style={{ borderColor: "var(--border)" }}
        >
          <form
            onSubmit={(event) => {
              event.preventDefault();
              handleSend();
            }}
            className="mx-auto max-w-3xl"
          >
            <div
              className="rounded-2xl border p-3 transition focus-within:ring-2"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border)",
                "--tw-ring-color": "var(--brass)",
              }}
            >
              <textarea
                ref={textareaRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Ask your tutor anything..."
                rows={2}
                maxLength={4000}
                className="max-h-40 w-full resize-y bg-transparent px-1 py-1 text-sm leading-6 outline-none placeholder:opacity-60"
                style={{ color: "var(--text)" }}
                aria-label="Message your AI tutor"
              />

              <div className="mt-2 flex items-center justify-between gap-3">
                <p
                  className="text-xs"
                  style={{ color: "var(--muted)" }}
                >
                  Enter to send · Shift + Enter for a new line
                </p>

                <button
                  type="submit"
                  disabled={!input.trim() || isThinking}
                  aria-label="Send message"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                  style={{
                    backgroundColor: "var(--brass)",
                    color: "#20243A",
                  }}
                >
                  <Send size={17} />
                </button>
              </div>
            </div>

            <p
              className="mt-3 text-center text-xs"
              style={{ color: "var(--muted)" }}
            >
              Demo mode: responses are predefined examples, not live AI output.
              Verify important information independently.
            </p>
          </form>
        </footer>
      </section>
    </div>
  );
}
