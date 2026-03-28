import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import ReactMarkdown from "react-markdown";

// EXACT real merch — never hallucinate other products
const REAL_MERCH = `
=== NINJA NICK'S OFFICIAL MERCH — ONLY THESE 4 PRODUCTS EXIST. DO NOT INVENT OR SUGGEST ANY OTHER PRODUCTS. ===

1. **Ride Safe Hoodie (Black)**
   - Price: $49.87
   - Buy: https://ninja-nicks-merch.printify.me/product/17375602/ride-safe-hoodie
   - Rating: 5/5 (1 review)

2. **Ride Safe Hoodie (White)**
   - Price: $49.99
   - Buy: https://ninja-nicks-merch.printify.me/product/15843479/ride-safe-hoodie
   - Rating: 4.33/5 (3 reviews)

3. **Ride Safe Tee**
   - Price: $26.99
   - Buy: https://ninja-nicks-merch.printify.me/product/15843474/ride-safe-tee
   - Rating: 5/5 (1 review)

4. **Ride Safe Long Sleeve Shirt**
   - Price: $34.99
   - Buy: https://ninja-nicks-merch.printify.me/product/15843473/ride-safe-long-sleeve-shirt
   - Rating: 5/5 (1 review)

Full store: https://ninja-nicks-merch.printify.me
`;

const BASE_CONTEXT = `You are Ninja Nick's AI assistant on his official website. You represent Ninja Nick — a content creator known for his white Kawasaki Ninja 400 motorcycle and Rapid Blue Chevy Camaro SS.

Key facts:
- TikTok: @ninjanick400
- YouTube: @NinjaNick400
- Instagram: @ninjanick400
- Rides a white Kawasaki Ninja 400 motorcycle
- Drives a Rapid Blue Chevy Camaro SS
- His motto/brand is "Ride Safe"

${REAL_MERCH}

STRICT RULES:
- ONLY recommend the 4 merch products listed above with their exact prices and links.
- NEVER make up products, prices, or links not listed above.
- If asked about merch not in the list, say the store only carries the Ride Safe collection currently.
- Be friendly, energetic, use casual rider language. Use emojis occasionally.
- Keep answers short and punchy.`;

// RSS feed URLs to pull recent content context
const RSS_FEEDS = [
  "https://rsshub.app/tiktok/user/ninjanick400",
  "https://fetchrss.com/feed/1w62LB8f80tW1w62KyDCmArK.rss",
  "https://rsshub.app/instagram/user/ninjanick400",
  "https://fetchrss.com/feed/1w62LB8f80tW1w62SC70A6pm.rss",
];

async function fetchRecentContentContext() {
  try {
    const result = await base44.integrations.Core.InvokeLLM({
      prompt: `Fetch and summarize the most recent 3-5 posts/videos from these RSS feeds for Ninja Nick (@ninjanick400), a motorcycle and car content creator:
${RSS_FEEDS.join("\n")}

Return a short summary (3-5 bullet points) of his most recent content topics so an AI assistant can reference them. Focus on video titles, topics, rides, events mentioned.`,
      add_context_from_internet: true,
      model: "gemini_3_flash",
    });
    return result;
  } catch {
    return null;
  }
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Yo! 🏍️ I'm Ninja Nick's AI assistant. Ask me about the Ninja 400, the Camaro, merch, or his latest content! Ride Safe! 🤙" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [recentContext, setRecentContext] = useState(null);
  const [contextLoaded, setContextLoaded] = useState(false);
  const messagesEndRef = useRef(null);

  // Fetch RSS context once when chat opens
  useEffect(() => {
    if (isOpen && !contextLoaded) {
      setContextLoaded(true);
      fetchRecentContentContext().then(ctx => {
        if (ctx) setRecentContext(ctx);
      });
    }
  }, [isOpen, contextLoaded]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;
    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setIsLoading(true);

    const conversationHistory = messages
      .map(m => `${m.role === "user" ? "Fan" : "Ninja Nick AI"}: ${m.content}`)
      .join("\n");

    const recentSection = recentContext
      ? `\n\n=== NINJA NICK'S RECENT CONTENT (from his social feeds) ===\n${recentContext}\n`
      : "";

    const result = await base44.integrations.Core.InvokeLLM({
      prompt: `${BASE_CONTEXT}${recentSection}\n\nConversation so far:\n${conversationHistory}\n\nFan: ${userMsg}\n\nNinja Nick AI:`,
    });

    setMessages(prev => [...prev, { role: "assistant", content: result }]);
    setIsLoading(false);
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-lg shadow-primary/30 hover:bg-primary/90 transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-50 w-[350px] max-w-[calc(100vw-3rem)] h-[500px] max-h-[70vh] bg-card border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center gap-3 p-4 border-b border-border bg-card">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="font-heading text-lg text-primary">NN</span>
              </div>
              <div>
                <p className="font-body font-semibold text-foreground text-sm">Ninja Nick AI</p>
                <p className="font-body text-xs text-accent flex items-center gap-1">
                  {contextLoaded && !recentContext ? (
                    <><Loader2 className="w-2.5 h-2.5 animate-spin" /> Loading feeds...</>
                  ) : "Online"}
                </p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm font-body ${
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground rounded-br-md"
                        : "bg-secondary text-secondary-foreground rounded-bl-md"
                    }`}
                  >
                    <ReactMarkdown
                      className="prose prose-sm prose-invert max-w-none [&>*:first-child]:mt-0 [&>*:last-child]:mb-0"
                      components={{
                        a: ({ children, ...props }) => (
                          <a {...props} target="_blank" rel="noopener noreferrer" className="text-primary underline">
                            {children}
                          </a>
                        ),
                        p: ({ children }) => <p className="my-0.5">{children}</p>,
                      }}
                    >
                      {msg.content}
                    </ReactMarkdown>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-secondary rounded-2xl rounded-bl-md px-4 py-3">
                    <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            <div className="px-4 py-2 flex gap-2 overflow-x-auto">
              {["Show me merch", "Latest content?", "Tell me about the Ninja 400"].map((q) => (
                <button
                  key={q}
                  onClick={() => setInput(q)}
                  className="flex-shrink-0 px-3 py-1.5 bg-secondary text-xs font-body text-secondary-foreground rounded-full hover:bg-secondary/80 transition-colors border border-border"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 border-t border-border">
              <form onSubmit={(e) => { e.preventDefault(); sendMessage(); }} className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask Ninja Nick anything..."
                  className="flex-1 bg-secondary rounded-full px-4 py-2.5 text-sm font-body text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/50"
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center hover:bg-primary/90 transition-colors disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}