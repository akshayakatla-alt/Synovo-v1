import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Menu,
  MessageSquarePlus,
  Paperclip,
  Search,
  Send,
  Settings,
  Sparkles,
  X
} from "lucide-react";
import { apiRequest } from "../api";

const prompts = [
  "Help me build a software application.",
  "Explain a complex concept.",
  "Analyze a research topic.",
  "Generate a project roadmap.",
  "Help me prepare for an interview.",
  "Improve my programming skills."
];

export default function AIChat() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [configured, setConfigured] = useState(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [ownerKey, setOwnerKey] = useState(
    () => sessionStorage.getItem("synovo-ai-owner-key") || ""
  );
  const [conversationId, setConversationId] = useState("");
  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!ownerKey) return;
    apiRequest(`/ai/conversations?owner_key=${encodeURIComponent(ownerKey)}`)
      .then((result) => setConversations(result.conversations || []))
      .catch((requestError) => {
        if (requestError.status === 401) {
          sessionStorage.removeItem("synovo-ai-owner-key");
          setOwnerKey("");
          setConversations([]);
          return;
        }
        setError(requestError.message || "Could not load conversations.");
      });
  }, [ownerKey]);

  async function loadConversations(key) {
    const result = await apiRequest(`/ai/conversations?owner_key=${encodeURIComponent(key)}`);
    setConversations(result.conversations || []);
  }

  async function openConversation(id, key = ownerKey) {
    setConversationId(id);
    setResponse("");
    setError("");
    try {
      const result = await apiRequest(
        `/ai/conversations/${encodeURIComponent(id)}/messages?owner_key=${encodeURIComponent(key)}`
      );
      setMessages(result.messages || []);
    } catch (requestError) {
      setError(requestError.message || "Could not load conversation history.");
    }
  }

  function newChat() {
    setConversationId("");
    setMessages([]);
    setResponse("");
    setPrompt("");
    setError("");
  }

  async function deleteConversation(id) {
    if (!ownerKey) return;
    try {
      await apiRequest(
        `/ai/conversations/${encodeURIComponent(id)}?owner_key=${encodeURIComponent(ownerKey)}`,
        { method: "DELETE", body: {} }
      );
      setConversations((items) => items.filter((item) => item.id !== id));
      if (conversationId === id) newChat();
    } catch (requestError) {
      setError(requestError.message || "Could not delete conversation.");
    }
  }

  function clearAiSession() {
    sessionStorage.removeItem("synovo-ai-owner-key");
    setOwnerKey("");
    setConversations([]);
    newChat();
  }

  async function sendMessage() {
    const message = prompt.trim();
    if (!message || sending) return;
    setSending(true);
    setError("");
    setResponse("");
    try {
      const result = await apiRequest("/ai/chat", {
        method: "POST",
        body: {
          message,
          ...(ownerKey ? { owner_key: ownerKey } : {}),
          ...(conversationId ? { conversation_id: conversationId } : {})
        }
      });
      setConfigured(result.configured);
      setResponse(result.message || "");
      if (result.owner_key) {
        sessionStorage.setItem("synovo-ai-owner-key", result.owner_key);
        setOwnerKey(result.owner_key);
      }
      if (result.conversation_id) {
        setConversationId(result.conversation_id);
        await openConversation(result.conversation_id, result.owner_key || ownerKey);
      }
      await loadConversations(result.owner_key || ownerKey);
    } catch (requestError) {
      setError(requestError.message || "Could not send your message.");
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#05070d] text-white pt-20">
      <div className="flex min-h-[calc(100vh-5rem)]">
        <aside
          className={`${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 flex fixed lg:static inset-y-20 left-0 z-40 w-72 flex-col border-r border-white/10 bg-[#080c16] p-5 transition-transform`}
        >
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <img src="/logo.svg" alt="Synovo" className="w-28" />
            </Link>
            <button aria-label="Close sidebar" onClick={() => setSidebarOpen(false)} className="lg:hidden">
              <X />
            </button>
          </div>
          <button onClick={newChat} className="mt-8 flex w-full items-center gap-3 rounded-xl bg-blue-600 px-4 py-3 text-left">
            <MessageSquarePlus size={18} /> New Chat
          </button>
          <label className="mt-6 flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-gray-500">
            <Search size={16} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search conversations"
              className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none"
            />
          </label>
          <div className="mt-8 text-xs uppercase tracking-widest text-gray-500">Recent</div>
          <div className="mt-4 space-y-2">
            {conversations
              .filter((item) => item.title.toLowerCase().includes(search.toLowerCase()))
              .map((item) => (
                <div key={item.id} className="flex items-center gap-2 rounded-xl border border-white/10">
                  <button
                    onClick={() => openConversation(item.id)}
                    className={`min-w-0 flex-1 px-3 py-2 text-left text-sm ${conversationId === item.id ? "text-blue-300" : "text-gray-300"}`}
                  >
                    <span className="block truncate">{item.title}</span>
                  </button>
                  <button
                    onClick={() => deleteConversation(item.id)}
                    aria-label={`Delete ${item.title}`}
                    className="px-3 py-2 text-xs text-gray-500 hover:text-red-400"
                  >
                    ×
                  </button>
                </div>
              ))}
            {!conversations.length && <p className="text-sm text-gray-500">No conversations yet.</p>}
          </div>
          <button onClick={clearAiSession} className="mt-8 flex items-center gap-3 text-gray-500 hover:text-gray-300">
            <Settings size={18} /> Clear AI session
          </button>
        </aside>

        <section className="flex-1 px-5 py-10 sm:px-10">
          <div className="mx-auto max-w-4xl">
            <div className="mb-10 flex items-center justify-between">
              <button onClick={() => setSidebarOpen(true)} className="lg:hidden" aria-label="Open sidebar">
                <Menu />
              </button>
              <Link to="/synovo-ai" className="flex items-center gap-2 text-sm text-gray-400 hover:text-blue-400">
                <ArrowLeft size={16} /> Product page
              </Link>
              <span className="rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1 text-xs text-amber-300">
                {configured === false ? "AI provider not configured" : "Backend chat"}
              </span>
            </div>

            <div className="text-center">
              <Sparkles className="mx-auto mb-5 text-blue-400" size={42} />
              <h1 className="text-4xl font-bold sm:text-5xl">How can Synovo help?</h1>
              <p className="mt-4 text-gray-400">Send a message to the Synovo backend chat service.</p>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {prompts.map((item) => (
                <button
                  key={item}
                  onClick={() => setPrompt(item)}
                  className="rounded-2xl border border-white/10 bg-[#0c101b] p-4 text-left text-sm text-gray-300 transition hover:border-blue-500/40"
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-white/10 bg-[#0c101b] p-3">
              <textarea
                value={prompt}
                onChange={(event) => setPrompt(event.target.value)}
                rows={3}
                placeholder="Ask Synovo anything..."
                className="w-full resize-none bg-transparent p-3 outline-none"
              />
              <div className="flex items-center justify-between border-t border-white/10 pt-3">
                <button disabled aria-label="Attach file" className="p-2 text-gray-500">
                  <Paperclip size={20} />
                </button>
                <button
                  onClick={sendMessage}
                  disabled={!prompt.trim() || sending}
                  className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2 text-sm disabled:opacity-60"
                >
                  <Send size={16} /> {sending ? "Sending..." : "Send"}
                </button>
              </div>
            </div>
            {messages.map((item, index) => (
              <div
                key={`${item.created_at}-${index}`}
                role="status"
                className={`mt-4 rounded-2xl border p-5 ${item.role === "user" ? "border-white/10 bg-[#0c101b]" : "border-blue-500/20 bg-blue-500/10"}`}
              >
                <p className="mb-2 text-xs uppercase tracking-widest text-gray-500">{item.role}</p>
                <p className="text-gray-200">{item.content}</p>
              </div>
            ))}
            {!messages.length && response && (
              <div role="status" className="mt-6 rounded-2xl border border-blue-500/20 bg-blue-500/10 p-5 text-gray-200">
                {response}
              </div>
            )}
            {error && (
              <p role="alert" className="mt-5 text-center text-red-400">{error}</p>
            )}
            <p className="mt-4 text-center text-xs text-gray-500">
              Conversation history is stored by the backend. File attachments remain unsupported.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
