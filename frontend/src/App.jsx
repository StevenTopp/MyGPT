import React, { useState } from "react";

const MODELS = [
  { id: "gpt-4.1-mini", label: "GPT-4.1 Mini（便宜）" },
  { id: "gpt-4.1", label: "GPT-4.1" },
  { id: "gpt-5.1", label: "GPT-5.1" },
];

function App() {
  const [sessions, setSessions] = useState([
    {
      id: "session-1",
      title: "新的对话",
      model: MODELS[0].id,
      messages: [],
    },
  ]);
  const [currentSessionId, setCurrentSessionId] = useState("session-1");
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);

  const currentSession = sessions.find((s) => s.id === currentSessionId);

  const apiBase =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:3001";

  const handleNewSession = () => {
    const id = `session-${Date.now()}`;
    const newSession = {
      id,
      title: "新的对话",
      model: MODELS[0].id,
      messages: [],
    };
    setSessions((prev) => [newSession, ...prev]);
    setCurrentSessionId(id);
  };

  const handleChangeModel = (modelId) => {
    setSessions((prev) =>
      prev.map((s) =>
        s.id === currentSessionId ? { ...s, model: modelId } : s
      )
    );
  };

  const handleSend = async () => {
    if (!input.trim() || !currentSession || isSending) return;

    const userMessage = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: input.trim(),
    };

    let updatedSession = {
      ...currentSession,
      messages: [...currentSession.messages, userMessage],
    };

    if (updatedSession.title === "新的对话") {
      updatedSession.title =
        userMessage.content.slice(0, 12) +
        (userMessage.content.length > 12 ? "..." : "");
    }

    setSessions((prev) =>
      prev.map((s) => (s.id === currentSessionId ? updatedSession : s))
    );
    setInput("");
    setIsSending(true);

    try {
      const res = await fetch(`${apiBase}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: updatedSession.model,
          messages: updatedSession.messages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await res.json();

      const assistantMessage = {
        id: `msg-${Date.now()}-assistant`,
        role: "assistant",
        content:
          data.reply ||
          data.error ||
          "（没有收到回复，可能是服务器错误）",
      };

      updatedSession = {
        ...updatedSession,
        messages: [...updatedSession.messages, assistantMessage],
      };

      setSessions((prev) =>
        prev.map((s) => (s.id === currentSessionId ? updatedSession : s))
      );
    } catch (err) {
      console.error(err);
      const errorMessage = {
        id: `msg-${Date.now()}-error`,
        role: "assistant",
        content: "请求出错了，请检查后端是否启动。",
      };
      updatedSession = {
        ...updatedSession,
        messages: [...updatedSession.messages, errorMessage],
      };
      setSessions((prev) =>
        prev.map((s) => (s.id === currentSessionId ? updatedSession : s))
      );
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="app-root">
      {/* 左侧侧边栏 */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <button className="new-chat-btn" onClick={handleNewSession}>
            + 新建对话
          </button>
        </div>
        <div className="session-list">
          {sessions.map((s) => (
            <button
              key={s.id}
              className={
                "session-item" +
                (s.id === currentSessionId ? " session-item-active" : "")
              }
              onClick={() => setCurrentSessionId(s.id)}
            >
              <div className="session-title">{s.title}</div>
              <div className="session-sub">
                {MODELS.find((m) => m.id === s.model)?.label || s.model}
              </div>
            </button>
          ))}
        </div>
      </aside>

      {/* 右侧主区域 */}
      <main className="main">
        {/* 顶部栏 */}
        <header className="main-header">
          <div className="logo-title">简易 GPT 前端</div>
          <div className="model-select">
            <span>模型：</span>
            <select
              value={currentSession?.model}
              onChange={(e) => handleChangeModel(e.target.value)}
            >
              {MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>
        </header>

        {/* 聊天内容 */}
        <div className="chat-area">
          {currentSession?.messages.length === 0 && (
            <div className="empty-tip">开始提问吧～</div>
          )}

          {currentSession?.messages.map((m) => (
            <div
              key={m.id}
              className={
                "msg-row " + (m.role === "user" ? "msg-row-user" : "msg-row-ai")
              }
            >
              <div className="msg-bubble">{m.content}</div>
            </div>
          ))}
        </div>

        {/* 输入区域 */}
        <div className="input-area">
          <textarea
            className="input-box"
            rows={1}
            placeholder="输入你的问题，Enter 发送，Shift+Enter 换行"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button
            className="send-btn"
            onClick={handleSend}
            disabled={isSending || !input.trim()}
          >
            {isSending ? "发送中..." : "发送"}
          </button>
        </div>
      </main>
    </div>
  );
}

export default App;
