"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Activity, ShieldCheck } from "lucide-react";

export function QosLatencyWidget() {
  const [mode, setMode] = useState<"compare" | "before" | "after">("compare");

  const showBefore = mode === "compare" || mode === "before";
  const showAfter = mode === "compare" || mode === "after";

  return (
    <div className="rounded-xl border border-slate-800 bg-[#07090e] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-cyan-400" aria-hidden="true" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-200">
            Loaded Ping Telemetry (Bufferbloat Fix)
          </span>
        </div>

        <div
          className="inline-flex rounded-lg border border-slate-800 bg-[#0c1018] p-0.5 text-xs"
          role="group"
          aria-label="QoS telemetry view mode"
        >
          {(["compare", "before", "after"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setMode(tab)}
              className={`rounded-md px-2.5 py-1 font-medium capitalize transition-colors ${
                mode === tab
                  ? "bg-cyan-500/20 text-cyan-300"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 space-y-3.5">
        {showBefore && (
          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-medium text-rose-300">
                Before · Flat-FIFO Shaper (Bufferbloat)
              </span>
              <span className="font-mono font-semibold text-rose-400">
                349–417 ms
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-slate-800/80">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "92%" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="h-full rounded-full bg-gradient-to-r from-rose-500 to-amber-500"
              />
            </div>
          </div>
        )}

        {showAfter && (
          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-medium text-emerald-300">
                After · Pure Strict Priority (SP) + 10 Rules
              </span>
              <span className="font-mono font-semibold text-emerald-400">
                8.3 ms avg (-97.8%)
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-slate-800/80">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "4.5%" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="h-full min-w-[14px] rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
              />
            </div>
          </div>
        )}
      </div>

      <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
        4-node Gigabit-backhaul EasyMesh topology · FTTH WAN classification isolating
        real-time interactive packets from bulk CDN downloads.
      </p>
    </div>
  );
}

export function HomelabArchitectureDiagram() {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#07090e] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-200">
            Sanitized Zero-Trust Edge Topology
          </span>
        </div>
        <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
          TLS + SSO + IDS
        </span>
      </div>

      <svg
        viewBox="0 0 680 190"
        className="w-full h-auto"
        role="img"
        aria-label="Sanitized homelab architecture diagram showing Edge TLS, Reverse Proxy with CrowdSec IDS, Authelia SSO, and isolated Docker service stacks"
      >
        {/* Connection Lines */}
        <line x1="128" y1="95" x2="178" y2="95" stroke="#22d3ee" strokeWidth="2" strokeDasharray="4 4" />
        <line x1="334" y1="95" x2="378" y2="95" stroke="#10b981" strokeWidth="2" strokeDasharray="4 4" />
        <line x1="504" y1="95" x2="538" y2="42" stroke="#64748b" strokeWidth="1.5" />
        <line x1="504" y1="95" x2="538" y2="95" stroke="#64748b" strokeWidth="1.5" />
        <line x1="504" y1="95" x2="538" y2="148" stroke="#64748b" strokeWidth="1.5" />

        {/* Node 1: Edge / DNS */}
        <rect x="12" y="55" width="116" height="80" rx="10" fill="#0c1018" stroke="#334155" strokeWidth="1.5" />
        <text x="70" y="84" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="700" fontFamily="monospace">
          Edge / TLS
        </text>
        <text x="70" y="103" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="sans-serif">
          HTTPS + AdGuard
        </text>
        <text x="70" y="118" textAnchor="middle" fill="#22d3ee" fontSize="9.5" fontFamily="monospace">
          DNS-over-TLS
        </text>

        {/* Node 2: Reverse Proxy + CrowdSec */}
        <rect x="178" y="50" width="156" height="90" rx="10" fill="#0c1018" stroke="#06b6d4" strokeWidth="1.5" />
        <text x="256" y="79" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="700" fontFamily="monospace">
          Reverse Proxy
        </text>
        <text x="256" y="98" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="sans-serif">
          Nginx Proxy Manager
        </text>
        <text x="256" y="117" textAnchor="middle" fill="#34d399" fontSize="10" fontFamily="monospace">
          + CrowdSec IDS
        </text>

        {/* Node 3: Authelia SSO */}
        <rect x="378" y="55" width="126" height="80" rx="10" fill="#0c1018" stroke="#10b981" strokeWidth="1.5" />
        <text x="441" y="85" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="700" fontFamily="monospace">
          Authelia SSO
        </text>
        <text x="441" y="104" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="sans-serif">
          Forward Auth
        </text>
        <text x="441" y="120" textAnchor="middle" fill="#34d399" fontSize="9.5" fontFamily="monospace">
          Zero-Trust Gate
        </text>

        {/* Node 4a: Media Stack */}
        <rect x="538" y="18" width="130" height="44" rx="8" fill="#111827" stroke="#334155" strokeWidth="1.2" />
        <text x="603" y="38" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600" fontFamily="monospace">
          Media (NVENC)
        </text>
        <text x="603" y="53" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="sans-serif">
          GPU Transcoding
        </text>

        {/* Node 4b: Storage & VPN */}
        <rect x="538" y="73" width="130" height="44" rx="8" fill="#111827" stroke="#334155" strokeWidth="1.2" />
        <text x="603" y="93" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600" fontFamily="monospace">
          Storage &amp; VPN
        </text>
        <text x="603" y="108" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="sans-serif">
          WireGuard Egress
        </text>

        {/* Node 4c: Backups & Logs */}
        <rect x="538" y="128" width="130" height="44" rx="8" fill="#111827" stroke="#334155" strokeWidth="1.2" />
        <text x="603" y="148" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600" fontFamily="monospace">
          Monitoring
        </text>
        <text x="603" y="163" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="sans-serif">
          Automated Backups
        </text>
      </svg>
    </div>
  );
}
