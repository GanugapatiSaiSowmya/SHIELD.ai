import { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Lock, FileText, CheckCircle, XCircle } from "lucide-react";
import Toggle from "../components/Toggle";
import { useToast } from "../context/ToastContext";

const API = "http://127.0.0.1:8000";
const MINT = "#2dd4bf";

const S = {
  card: {
    background: "var(--glass-bg)",
    backdropFilter: "blur(24px)",
    WebkitBackdropFilter: "blur(24px)",
    border: "1px solid var(--border-subtle)",
    borderRadius: 12,
    boxShadow: "0 0 24px rgba(45, 212, 191, 0.06)",
    padding: "24px 32px", // Reduced from 32px 40px
  },
  heading: {
    fontFamily: "JetBrains Mono, monospace",
    fontSize: 14, // Slightly smaller
    fontWeight: 700,
    color: "var(--mint)",
    letterSpacing: "0.12em",
    marginBottom: 16, // Reduced from 20
  },
  toggleRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 20,
    padding: "12px 20px", // Reduced from 16px 24px
    borderRadius: 10,
    background: "var(--bg-midnight-light)",
    border: "1px solid var(--border-subtle)",
    marginBottom: 16, // Reduced from 20
  },
  toggleLabel: {
    fontSize: 13, // Slightly smaller
    fontWeight: 600,
    color: "var(--text-heading)",
    marginBottom: 2, // Tightened
  },
  toggleSub: {
    fontSize: 11, // Slightly smaller
    color: "var(--slate-500)",
    lineHeight: 1.4,
  },
  fieldWrap: {
    marginBottom: 12, // Reduced from 18 - very tight vertical stack
  },
  label: {
    display: "block",
    fontFamily: "JetBrains Mono, monospace",
    fontSize: 10, // Smaller
    fontWeight: 700,
    fontStyle: "italic",
    letterSpacing: "0.22em",
    color: "var(--mint)",
    marginBottom: 4, // Minimal gap to input
  },
  input: {
    width: "100%",
    padding: "10px 14px", // Reduced from 12px
    borderRadius: 6,
    background: "var(--bg-midnight-light)",
    color: "var(--text-main)",
    border: "1px solid var(--border-subtle)",
    fontFamily: "JetBrains Mono, monospace",
    fontSize: 13,
    outline: "none",
    transition: "border-color 0.2s",
  },
  hint: {
    fontFamily: "JetBrains Mono, monospace",
    fontSize: 10,
    color: "var(--slate-500)",
    marginTop: 4,
    lineHeight: 1.4,
  },
  saveDivider: {
    marginTop: 16, // Reduced from 24
    paddingTop: 16,
    borderTop: "1px solid var(--border-subtle)",
  },
  saveBtn: {
    fontFamily: "JetBrains Mono, monospace",
    fontSize: 10,
    letterSpacing: "0.14em",
    fontWeight: 700,
    padding: "12px 28px",
    borderRadius: 6,
    background: "var(--mint)",
    color: "var(--bg-midnight)",
    border: "none",
    cursor: "pointer",
  },
  tabBar: {
    display: "flex",
    flexWrap: "wrap",
    gap: 12,
    borderBottom: "1px solid var(--border-subtle)",
    paddingBottom: 16, // Reduced from 24
    marginBottom: 24, // Reduced from 32
  },
  tabBtn: (active) => ({
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "10px 16px",
    borderRadius: 6,
    fontFamily: "JetBrains Mono, monospace",
    fontSize: 10,
    letterSpacing: "0.1em",
    fontWeight: 600,
    border: active ? "1px solid var(--mint-glow)" : "1px solid var(--border-subtle)",
    background: active ? "var(--mint-dim)" : "transparent",
    color: active ? "var(--mint)" : "var(--slate-500)",
    cursor: "pointer",
    transition: "all 0.2s",
  }),
  th: {
    fontFamily: "JetBrains Mono, monospace",
    fontSize: 10,
    fontWeight: 600,
    color: "var(--slate-500)",
    paddingBottom: 8,
    paddingLeft: 12,
    textAlign: "left",
    borderBottom: "1px solid var(--border-subtle)",
  },
  td: {
    padding: "10px 12px",
    borderBottom: "1px solid var(--border-subtle)",
  },
};

export default function Settings() {
  const { showToast } = useToast();
  const token = localStorage.getItem("token");
  const [activeTab, setActiveTab] = useState("stealth");
  const [stealthEnabled, setStealthEnabled] = useState(false);
  const [stealthLevel, setStealthLevel] = useState(1);
  const [decoySkin, setDecoySkin] = useState("calculator");
  const [newSecretKey, setNewSecretKey] = useState("");
  const [stealthSaving, setStealthSaving] = useState(false);
  const [logs, setLogs] = useState([]);
  const [logsLoading, setLogsLoading] = useState(false);

  useEffect(() => { fetchStealth(); }, []);
  useEffect(() => { if (activeTab === "logs") fetchLogs(); }, [activeTab]);

  const fetchStealth = async () => {
    try {
      const res = await axios.get(`${API}/auth/stealth`, { headers: { Authorization: `Bearer ${token}` } });
      setStealthEnabled(res.data.stealth_enabled);
      setStealthLevel(res.data.stealth_level);
      setDecoySkin(res.data.decoy_skin);
    } catch (e) { console.error(e); }
  };

  const saveStealth = async () => {
    setStealthSaving(true);
    try {
      const payload = { stealth_enabled: stealthEnabled, stealth_level: stealthLevel, decoy_skin: decoySkin };
      if (newSecretKey) payload.new_secret_key = newSecretKey;
      const res = await axios.post(`${API}/auth/stealth`, payload, { headers: { Authorization: `Bearer ${token}` } });
      localStorage.setItem("stealth_mode", res.data.stealth_enabled);
      localStorage.setItem("stealth_level", res.data.stealth_level);
      localStorage.setItem("stealth_skin", res.data.decoy_skin);
      setNewSecretKey("");
      showToast("Stealth protocols updated.", "success");
    } catch {
      showToast("Failed to save stealth settings.", "alert");
    } finally {
      setStealthSaving(false);
    }
  };

  const fetchLogs = async () => {
    setLogsLoading(true);
    try {
      const res = await axios.get(`${API}/auth/logs`, { headers: { Authorization: `Bearer ${token}` } });
      setLogs(res.data);
    } catch (e) { console.error(e); }
    finally { setLogsLoading(false); }
  };

  const tabs = [
    { id: "stealth", label: "Stealth Protocols", Icon: Lock },
    { id: "logs",    label: "Access Logs",       Icon: FileText },
  ];

  const decoyHint =
    decoySkin === "calculator" ? "Calculator: type key and press =." :
    decoySkin === "weather"    ? "Weather: type key in search." :
    decoySkin === "news"       ? "News: type key in search." :
                                 "Notes: type key in title/body, tap (+).";

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ maxWidth: 680 }}>

      <div style={S.tabBar}>
        {tabs.map(({ id, label, Icon }) => (
          <motion.button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            style={S.tabBtn(activeTab === id)}
            whileTap={{ scale: 0.97 }}
          >
            <Icon size={14} strokeWidth={1.5} />
            {label.toUpperCase()}
          </motion.button>
        ))}
      </div>

      {activeTab === "stealth" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={S.card}
        >
          <h2 style={S.heading}>STEALTH PROTOCOLS</h2>

          <div style={S.toggleRow}>
            <div>
              <p style={S.toggleLabel}>Stealth Mode</p>
              <p style={S.toggleSub}>Hide SHIELD.AI behind a decoy</p>
            </div>
            <Toggle value={stealthEnabled} onChange={setStealthEnabled} activeColor={MINT} />
          </div>

          {stealthEnabled && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              style={{ overflow: "hidden" }}
            >
              <div style={S.fieldWrap}>
                <label style={S.label}>SECURITY LEVEL</label>
                <select
                  value={stealthLevel}
                  onChange={(e) => setStealthLevel(Number(e.target.value))}
                  style={S.input}
                >
                  <option value={1}>Level 1 — Standard</option>
                  <option value={2}>Level 2 — Hidden Decoy</option>
                  <option value={3}>Level 3 — Hidden + Biometric</option>
                </select>
              </div>

              {(stealthLevel === 2 || stealthLevel === 3) && (
                <>
                  <div style={S.fieldWrap}>
                    <label style={S.label}>DECOY SKIN</label>
                    <select
                      value={decoySkin}
                      onChange={(e) => setDecoySkin(e.target.value)}
                      style={S.input}
                    >
                      <option value="calculator">Calculator App</option>
                      <option value="weather">Weather App</option>
                      <option value="notes">Notes App</option>
                      <option value="news">News Reader</option>
                    </select>
                  </div>

                  <div style={S.fieldWrap}>
                    <label style={S.label}>SECRET DECOY KEY</label>
                    <input
                      type="password"
                      placeholder="Leave blank to keep current"
                      value={newSecretKey}
                      onChange={(e) => setNewSecretKey(e.target.value)}
                      style={S.input}
                    />
                    <p style={S.hint}>{decoyHint}</p>
                  </div>
                </>
              )}
            </motion.div>
          )}

          <div style={S.saveDivider}>
            <motion.button
              type="button"
              onClick={saveStealth}
              disabled={stealthSaving}
              style={{ ...S.saveBtn, opacity: stealthSaving ? 0.5 : 1, cursor: stealthSaving ? "not-allowed" : "pointer" }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              {stealthSaving ? "SAVING…" : "SAVE PROTOCOLS"}
            </motion.button>
          </div>
        </motion.div>
      )}

      {activeTab === "logs" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ ...S.card, overflowX: "auto" }}
        >
          <h2 style={S.heading}>ACCESS LOGS</h2>

          {logsLoading ? (
            <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "#64748b" }}>
              Loading logs…
            </p>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  {["Timestamp", "Event", "Status", "IP"].map((h) => (
                    <th key={h} style={S.th}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {logs.map((log) => (
                  <motion.tr key={log.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <td style={{ ...S.td, fontFamily: "JetBrains Mono, monospace", fontSize: 10, color: "var(--slate-400)" }}>
                      {new Date(log.timestamp).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                    </td>
                    <td style={{ ...S.td, color: "var(--text-main)", fontSize: 12 }}>
                      {log.event_type}
                    </td>
                    <td style={{ ...S.td, color: log.status === "success" ? "var(--mint)" : "var(--rose-alert)" }}>
                      <span style={{ display: "flex", alignItems: "center", gap: 4, fontFamily: "JetBrains Mono, monospace", fontSize: 11 }}>
                        {log.status === "success" ? <CheckCircle size={12} /> : <XCircle size={12} />}
                        {log.status}
                      </span>
                    </td>
                    <td style={{ ...S.td, fontFamily: "JetBrains Mono, monospace", fontSize: 10, color: "var(--slate-500)" }}>
                      {log.ip_address || "Unknown"}
                    </td>
                  </motion.tr>
                ))}
                {logs.length === 0 && (
                  <tr>
                    <td colSpan={4} style={{ padding: "24px 12px", textAlign: "center", fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "#475569" }}>
                      No access logs found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}