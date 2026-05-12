"use client";
import { useState, useRef, useEffect } from "react";

export default function Home() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "hey 👋 i'm aria, sarah chen's assistant. she's a realtor in toronto with active listings in king west, yorkville, and north york. ask me anything about her properties — pricing, showings, the neighborhoods, financing. i'm here 24/7 so you don't have to wait."
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMessage = { role: "user", content: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages })
      });
      const data = await res.json();
      setMessages([...newMessages, { role: "assistant", content: data.reply }]);
    } catch (e) {
      setMessages([...newMessages, { role: "assistant", content: "hmm, my brain's lagging. try again in a sec." }]);
    }
    setLoading(false);
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#F5EFE6", color: "#1A1A1A" }}>
      {/* Hero */}
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "60px 24px 24px" }}>
        <div style={{
          width: 80, height: 80, borderRadius: "50%",
          background: "#E85D3C", display: "flex", alignItems: "center", justifyContent: "center",
          marginBottom: 24, fontFamily: "Georgia, serif", fontSize: 52, color: "#F5EFE6",
          fontStyle: "italic", lineHeight: 1
        }}>
          a
        </div>
        <h1 style={{ fontSize: 38, lineHeight: 1.15, margin: "0 0 16px", fontWeight: 700, letterSpacing: -0.5 }}>
          i answered 47 of your dms last night.
          <br/>
          <span style={{ color: "#E85D3C" }}>you're welcome.</span>
        </h1>
        <p style={{ fontSize: 18, lineHeight: 1.5, color: "#555", margin: "0 0 32px" }}>
          i'm aria — an AI receptionist for realtors. i reply to dms, qualify buyers, book showings, and hand you the hot leads. 24/7. never miss another deal.
        </p>
        <div style={{
          background: "#FFF", borderRadius: 12, padding: 20, marginBottom: 24,
          border: "1px solid #E5DDD0"
        }}>
          <p style={{ margin: 0, fontSize: 15, color: "#666" }}>
            <strong style={{ color: "#1A1A1A" }}>try me below.</strong> i'm currently working for <em>sarah chen, a fictional toronto realtor</em>. chat with me like you're a buyer interested in her listings. when you've seen enough, dm <strong>@heyaria.co</strong> on instagram to set me up for your business.
          </p>
        </div>
      </div>

      {/* Chat */}
      <div style={{
        maxWidth: 720, margin: "0 auto 60px", padding: "0 24px"
      }}>
        <div style={{
          background: "#FFF", borderRadius: 16, border: "1px solid #E5DDD0",
          overflow: "hidden", display: "flex", flexDirection: "column",
          height: 500
        }}>
          <div style={{
            padding: "16px 20px", borderBottom: "1px solid #E5DDD0",
            display: "flex", alignItems: "center", gap: 12
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: "50%",
              background: "#E85D3C", display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "Georgia, serif", fontSize: 22, color: "#F5EFE6", fontStyle: "italic"
            }}>a</div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 15 }}>aria</div>
              <div style={{ fontSize: 12, color: "#22A45D" }}>● online · responds instantly</div>
            </div>
          </div>

          <div style={{ flex: 1, overflowY: "auto", padding: 20 }}>
            {messages.map((m, i) => (
              <div key={i} style={{
                display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start",
                marginBottom: 12
              }}>
                <div style={{
                  maxWidth: "80%", padding: "10px 14px", borderRadius: 14,
                  background: m.role === "user" ? "#E85D3C" : "#F5EFE6",
                  color: m.role === "user" ? "#FFF" : "#1A1A1A",
                  fontSize: 15, lineHeight: 1.4, whiteSpace: "pre-wrap"
                }}>
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ display: "flex", justifyContent: "flex-start" }}>
                <div style={{
                  padding: "10px 14px", borderRadius: 14, background: "#F5EFE6",
                  fontSize: 15, color: "#999"
                }}>
                  typing...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div style={{ borderTop: "1px solid #E5DDD0", padding: 12, display: "flex", gap: 8 }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="ask aria anything..."
              disabled={loading}
              style={{
                flex: 1, padding: "12px 14px", borderRadius: 10, border: "1px solid #E5DDD0",
                fontSize: 15, outline: "none", background: "#FAFAFA"
              }}
            />
            <button
              onClick={sendMessage}
              disabled={loading || !input.trim()}
              style={{
                padding: "12px 20px", borderRadius: 10, border: "none",
                background: "#E85D3C", color: "#FFF", fontWeight: 600, fontSize: 15,
                cursor: "pointer", opacity: loading || !input.trim() ? 0.5 : 1
              }}
            >
              send
            </button>
          </div>
        </div>

        <p style={{ textAlign: "center", fontSize: 13, color: "#999", marginTop: 16 }}>
          impressed? dm <strong style={{ color: "#E85D3C" }}>@heyaria.co</strong> on instagram. i'll be set up on your listings within 24 hours.
        </p>
      </div>
    </div>
  );
}
