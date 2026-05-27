import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ShieldIcon from "./ShieldIcon";
import ThemeToggle from "./ThemeToggle";

export default function Header({ onLogout, onDecoyToggle }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const tick = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(tick);
  }, []);

  const hh = String(time.getHours()).padStart(2, "0");
  const mm = String(time.getMinutes()).padStart(2, "0");
  const ss = String(time.getSeconds()).padStart(2, "0");

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="sticky top-0 z-50 border-b backdrop-blur-3xl px-8"
      style={{
        borderColor: "var(--border-subtle)",
        backgroundColor: "var(--glass-bg)",
      }}
    >
      <motion.div
        className="max-w-[1400px] mx-auto flex items-center h-[70px] gap-6"
        initial={false}
      >
        <motion.div
          className="flex items-center gap-3 flex-1"
          whileHover={{ scale: 1.01 }}
        >
          <ShieldIcon size={32} pulse />
          <motion.div
            animate={{ textShadow: ["0 0 8px rgba(45,212,191,0.3)", "0 0 20px rgba(45,212,191,0.6)", "0 0 8px rgba(45,212,191,0.3)"] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <motion.div
              className="text-xl font-bold tracking-[0.25em]"
              style={{ fontFamily: "var(--font-mono)", color: "var(--mint)" }}
            >
              SHIELD.AI
            </motion.div>
            <motion.div className="text-[10px] tracking-[0.2em] text-slate-500 font-semibold">
              DIGITAL BODYGUARD
            </motion.div>
          </motion.div>
        </motion.div>

        <div className="flex items-center gap-5">
          {onDecoyToggle && (
            <motion.button
              type="button"
              onClick={onDecoyToggle}
              title="Stealth decoy switch"
              className="w-12 h-6 rounded-full relative"
              style={{ backgroundColor: "var(--bg-midnight-light)", border: "1px solid var(--border-subtle)" }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="absolute top-1 left-1 w-4 h-4 rounded-full bg-slate-500" />
            </motion.button>
          )}

          <motion.div
            className="mono text-sm px-3 py-1.5 rounded-md tabular-nums"
            style={{
              color: "var(--mint)",
              backgroundColor: "var(--mint-dim)",
              border: "1px solid var(--mint-glow)",
            }}
            key={time.getSeconds()}
            initial={{ opacity: 0.7 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.15 }}
          >
            {hh}:{mm}:{ss}
          </motion.div>

          <div
            className="flex items-center gap-2 px-4 py-1.5 rounded-md"
            style={{
              backgroundColor: "var(--glass-bg)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            <span className="w-2 h-2 rounded-full animate-pulse-mint" style={{ backgroundColor: "var(--mint)" }} />
            <span className="text-[11px] tracking-[0.15em] font-semibold mono" style={{ color: "var(--mint)" }}>
              SYSTEM ACTIVE
            </span>
          </div>

          <ThemeToggle />

          {onLogout && (
            <motion.button
              type="button"
              onClick={onLogout}
              className="mono text-[11px] tracking-widest px-4 py-2 rounded-md hover:border-mint/40 hover:text-mint transition-colors font-bold"
              style={{
                border: "1px solid var(--border-subtle)",
                color: "var(--slate-300)",
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              DISCONNECT
            </motion.button>
          )}
        </div>
      </motion.div>
    </motion.header>
  );
}
