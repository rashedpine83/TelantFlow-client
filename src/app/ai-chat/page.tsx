"use client";

import { useState, useRef, useEffect } from "react";
import { aiAPI } from "@/lib/api";
import { FiSend, FiBot, FiUser, FiZap } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function AIChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hello! I'm your TelantFlow AI Assistant. I can help you find events, answer questions about the platform, and provide recommendations. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const chatEnd = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEnd.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userMsg: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await aiAPI.chat({
        message: input,
        history: messages
          .slice(-6)
          .map((m) => ({ role: m.role, content: m.content })),
      });
      const aiMsg: Message = { role: "assistant", content: res.data.response };
      setMessages((prev) => [...prev, aiMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, I encountered an error. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const fetchAnalysis = async () => {
    setShowAnalysis(true);
    try {
      const res = await aiAPI.analyzeTrends();
      setAnalysis(res.data);
    } catch {
      setAnalysis({
        analysis: "Analysis currently unavailable.",
        stats: { totalEvents: 0, categories: {}, avgPrice: 0 },
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold">AI Assistant</h1>
        <p className="text-muted-foreground mt-1">
          Your intelligent event companion
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-card border border-border rounded-2xl overflow-hidden h-[600px] flex flex-col">
            <div className="p-4 border-b border-border bg-muted/30 flex items-center gap-2">
              <FiBot className="text-primary" size={20} />
              <span className="font-medium">AI Chat</span>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <AnimatePresence>
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}
                  >
                    {msg.role === "assistant" && (
                      <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <FiBot className="text-primary" size={16} />
                      </div>
                    )}
                    <div
                      className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.role === "user" ? "bg-primary text-white rounded-tr-sm" : "bg-muted rounded-tl-sm"}`}
                    >
                      {msg.content}
                    </div>
                    {msg.role === "user" && (
                      <div className="w-8 h-8 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                        <FiUser className="text-secondary" size={16} />
                      </div>
                    )}
                  </motion.div>
                ))}
                {loading && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex gap-3"
                  >
                    <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center">
                      <FiBot className="text-primary" size={16} />
                    </div>
                    <div className="bg-muted p-3 rounded-2xl rounded-tl-sm">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                        <span
                          className="w-2 h-2 bg-primary rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        />
                        <span
                          className="w-2 h-2 bg-primary rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <div ref={chatEnd} />
            </div>
            <div className="p-4 border-t border-border">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Ask me anything about events..."
                  className="flex-1 px-4 py-2.5 rounded-xl bg-background border border-border focus:border-primary focus:outline-none transition-all text-sm"
                />
                <button
                  onClick={handleSend}
                  disabled={loading || !input.trim()}
                  className="px-4 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl transition-all disabled:opacity-50"
                >
                  <FiSend size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <button
            onClick={fetchAnalysis}
            className="w-full p-4 bg-card border border-border rounded-2xl hover:border-primary/30 transition-all text-left"
          >
            <div className="flex items-center gap-2 mb-2">
              <FiZap className="text-primary" />
              <span className="font-medium">Analyze Trends</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Get AI-powered insights about event trends and platform statistics
            </p>
          </button>

          <div className="bg-card border border-border rounded-2xl p-4">
            <h3 className="font-medium text-sm mb-3">Suggested Questions</h3>
            <div className="space-y-2">
              {[
                "What events are coming up?",
                "How do I create an event?",
                "What categories are popular?",
                "Tell me about TelantFlow features",
              ].map((q) => (
                <button
                  key={q}
                  onClick={() => {
                    setInput(q);
                  }}
                  className="w-full text-left text-xs p-2 rounded-lg bg-muted hover:bg-muted/80 transition-all text-muted-foreground hover:text-foreground"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {showAnalysis && analysis && (
            <div className="bg-card border border-border rounded-2xl p-4">
              <h3 className="font-medium text-sm mb-2">Trend Analysis</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {analysis.analysis}
              </p>
              {analysis.stats && (
                <div className="mt-3 pt-3 border-t border-border grid grid-cols-3 gap-2 text-center text-xs">
                  <div>
                    <div className="font-bold text-primary">
                      {analysis.stats.totalEvents}
                    </div>
                    <div className="text-muted-foreground">Events</div>
                  </div>
                  <div>
                    <div className="font-bold text-secondary">
                      ${analysis.stats.avgPrice?.toFixed(0) || "0"}
                    </div>
                    <div className="text-muted-foreground">Avg Price</div>
                  </div>
                  <div>
                    <div className="font-bold text-accent">
                      {Object.keys(analysis.stats.categories || {}).length}
                    </div>
                    <div className="text-muted-foreground">Categories</div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
