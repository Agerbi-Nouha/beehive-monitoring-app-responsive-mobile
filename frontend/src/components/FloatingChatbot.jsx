import React, { useEffect, useMemo, useRef, useState } from 'react';
import axios from 'axios';
import { MessageSquare, X, Send, Trash2 } from 'lucide-react';
import { useLocation, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const STORAGE_OPEN = 'chatbot_open';
const STORAGE_MESSAGES = 'chatbot_messages';

const quickActionsByRoute = [
  { match: /^\/$/, actions: ['Show hive health summary', 'Why is a hive unhealthy?', 'How to reduce alert spam?'] },
  { match: /^\/hives/, actions: ['Open hive details', 'How to add a new hive? (admin)', 'How to connect ESP32?'] },
  { match: /^\/history/, actions: ['Explain chart trends', 'How to change time range?'] },
  { match: /^\/alerts/, actions: ['What does this alert mean?', 'How to resolve an alert? (admin)'] },
  { match: /^\/sensors/, actions: ['What does each sensor do?', 'How to calibrate light (LDR)?', 'Sound sensor normal range?'] },
  { match: /^\/map/, actions: ['Open a hive in Google Maps', 'Why GPS differs from expected?'] },
  { match: /^\/export/, actions: ['Export PDF for last 24h', 'Export alerts only'] },
  { match: /^\/settings/, actions: ['How to set thresholds?', 'Best cooldown value?'] },
  { match: /^\/admin\/devices/, actions: ['How to create device key?', 'ESP32 header x-api-key example'] },
];

function loadMessages() {
  try {
    const raw = localStorage.getItem(STORAGE_MESSAGES);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveMessages(msgs) {
  localStorage.setItem(STORAGE_MESSAGES, JSON.stringify(msgs.slice(-50)));
}

export default function FloatingChatbot() {
  const { role } = useAuth();
  const location = useLocation();
  const params = useParams();
  const route = location.pathname;

  const [open, setOpen] = useState(() => localStorage.getItem(STORAGE_OPEN) === 'true');
  const [messages, setMessages] = useState(() => loadMessages());
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);

  const listRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_OPEN, open ? 'true' : 'false');
  }, [open]);

  useEffect(() => {
    saveMessages(messages);
    requestAnimationFrame(() => {
      if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
    });
  }, [messages]);

  const quickActions = useMemo(() => {
    const entry = quickActionsByRoute.find((e) => e.match.test(route));
    return entry?.actions || ['Help me use the app', 'Why are alerts triggered?', 'How to connect ESP32 live data?'];
  }, [route]);

  const selectedHiveId = useMemo(() => {
    if (route.startsWith('/hives/') && route.split('/').length >= 3) {
      return route.split('/')[2];
    }
    return null;
  }, [route]);

  function clearChat() {
    setMessages([]);
    localStorage.removeItem(STORAGE_MESSAGES);
  }

  async function send(text) {
    const trimmed = String(text || '').trim();
    if (!trimmed || busy) return;

    const next = [...messages, { role: 'user', content: trimmed, ts: Date.now() }];
    setMessages(next);
    setInput('');
    setBusy(true);

    try {
      const res = await axios.post('/api/chat', {
        message: trimmed,
        hiveId: selectedHiveId,
        context: { route, role, params },
      });
      setMessages((prev) => [...prev, { role: 'assistant', content: res.data.reply, ts: Date.now(), mode: res.data.mode }]);
    } catch (e) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            'I could not reach the chat service. Make sure backend is running and OPENAI_API_KEY is set if you want AI answers.',
          ts: Date.now(),
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="pointer-events-none fixed inset-x-3 bottom-3 z-50 flex justify-end sm:inset-x-auto sm:right-4">
      {!open ? (
        <button
          className="pointer-events-auto btn btn-primary flex h-12 w-12 items-center justify-center rounded-full p-0 shadow-soft"
          onClick={() => setOpen(true)}
          title="Open assistant"
        >
          <MessageSquare size={20} />
        </button>
      ) : (
        <div className="pointer-events-auto card flex max-h-[78vh] w-full max-w-[380px] flex-col overflow-hidden sm:max-h-[72vh]">
          <div className="flex items-center justify-between gap-2 border-b border-border px-3 py-2">
            <div className="flex min-w-0 items-center gap-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/15">🐝</div>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold">Hive Assistant</div>
                <div className="truncate text-xs text-muted">Ask anything • role: {role}</div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button className="btn btn-ghost h-8 w-8 p-0" onClick={clearChat} title="Clear chat">
                <Trash2 size={16} />
              </button>
              <button className="btn btn-ghost h-8 w-8 p-0" onClick={() => setOpen(false)} title="Close">
                <X size={16} />
              </button>
            </div>
          </div>

          <div ref={listRef} className="min-h-0 flex-1 overflow-y-auto p-3 space-y-2">
            {messages.length === 0 && (
              <div className="text-sm text-muted">
                Hi! I can explain sensor readings, alerts, and how to connect the ESP32 for live data.
              </div>
            )}

            {messages.map((m, idx) => (
              <div key={idx} className={m.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                <div
                  className={
                    m.role === 'user'
                      ? 'max-w-[85%] rounded-2xl bg-accent px-3 py-2 text-sm text-white'
                      : 'max-w-[85%] rounded-2xl bg-black/5 px-3 py-2 text-sm dark:bg-white/5'
                  }
                >
                  {m.content}
                </div>
              </div>
            ))}

            {busy && <div className="text-xs text-muted">Thinking...</div>}
          </div>

          <div className="border-t border-border px-3 py-2">
            <div className="flex flex-wrap gap-2 pb-2">
              {quickActions.slice(0, 3).map((a) => (
                <button
                  key={a}
                  className="badge cursor-pointer bg-accent/10 text-accent hover:bg-accent/15"
                  onClick={() => send(a)}
                >
                  {a}
                </button>
              ))}
            </div>

            <form
              className="flex items-end gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
            >
              <input
                className="input min-w-0 flex-1"
                placeholder="Ask about alerts, sensors, ESP32..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button className="btn btn-primary h-10 w-10 shrink-0 p-0" type="submit" disabled={busy}>
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
