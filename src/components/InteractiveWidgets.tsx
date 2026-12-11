"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Activity, ShieldCheck } from "lucide-react";

export function QosLatencyWidget() {
  const [mode, setMode] = useState<"compare" | "before" | "after">("compare");

  const showBefore = mode === "compare" || mode === "before";
  const showAfter = mode === "compare" || mode === "after";

  return (
    <div className="border border-white/15 bg-[#161616] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-white" aria-hidden="true" />
          <span className="font-[family-name:var(--font-montserrat)] text-xs font-bold uppercase tracking-wider text-white">
            Loaded Ping Telemetry (Bufferbloat Fix)
          </span>
        </div>

        <div
          className="inline-flex border border-white/20 bg-[#111111] p-0.5 text-xs"
          role="group"
          aria-label="QoS telemetry view mode"
        >
          {(["compare", "before", "after"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setMode(tab)}
              aria-pressed={mode === tab}
              className={`px-2.5 py-1 font-[family-name:var(--font-montserrat)] text-[11px] font-bold uppercase tracking-wider transition-colors ${
                mode === tab
                  ? "bg-white text-black"
                  : "text-[#999999] hover:text-white"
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
              <span className="font-medium text-[#B3B3B3]">
                Before · Flat-FIFO Shaper (Bufferbloat)
              </span>
              <span className="font-mono font-semibold text-[#A3A3A3]">
                349–417 ms
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden bg-[#2A2A2A]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "92%" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="h-full bg-[#666666]"
              />
            </div>
          </div>
        )}

        {showAfter && (
          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-semibold text-white">
                After · Pure Strict Priority (SP) + 10 Rules
              </span>
              <span className="font-mono font-bold text-white">
                8.3 ms avg (-97.8%)
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden bg-[#2A2A2A]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "4.5%" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="h-full min-w-[14px] bg-white"
              />
            </div>
          </div>
        )}
      </div>

      <p className="mt-3 text-[11px] leading-relaxed text-[#999999]">
        4-node Gigabit-backhaul EasyMesh topology · FTTH WAN classification isolating
        real-time interactive packets from bulk CDN downloads.
      </p>
    </div>
  );
}

export function HomelabArchitectureDiagram() {
  return (
    <div className="border border-white/15 bg-[#161616] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-white" aria-hidden="true" />
          <span className="font-[family-name:var(--font-montserrat)] text-xs font-bold uppercase tracking-wider text-white">
            Sanitized Zero-Trust Edge Topology
          </span>
        </div>
        <span className="border border-white/25 bg-[#111111] px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
          TLS + SSO + IDS
        </span>
      </div>

      <svg
        viewBox="0 0 680 190"
        className="h-auto w-full"
        role="img"
        aria-label="Sanitized homelab architecture diagram showing Edge TLS, Reverse Proxy with CrowdSec IDS, Authelia SSO, and isolated Docker service stacks"
      >
        {/* Connection Lines */}
        <line x1="128" y1="95" x2="178" y2="95" stroke="#888888" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="334" y1="95" x2="378" y2="95" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="504" y1="95" x2="538" y2="42" stroke="#666666" strokeWidth="1.5" />
        <line x1="504" y1="95" x2="538" y2="95" stroke="#666666" strokeWidth="1.5" />
        <line x1="504" y1="95" x2="538" y2="148" stroke="#666666" strokeWidth="1.5" />

        {/* Node 1: Edge / DNS */}
        <rect x="12" y="55" width="116" height="80" fill="#111111" stroke="#555555" strokeWidth="1.5" />
        <text x="70" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="monospace">
          Edge / TLS
        </text>
        <text x="70" y="103" textAnchor="middle" fill="#A3A3A3" fontSize="10" fontFamily="sans-serif">
          HTTPS + AdGuard
        </text>
        <text x="70" y="118" textAnchor="middle" fill="#D4D4D4" fontSize="9.5" fontFamily="monospace">
          DNS-over-TLS
        </text>

        {/* Node 2: Reverse Proxy + CrowdSec */}
        <rect x="178" y="50" width="156" height="90" fill="#111111" stroke="#FFFFFF" strokeWidth="1.5" />
        <text x="256" y="79" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="monospace">
          Reverse Proxy
        </text>
        <text x="256" y="98" textAnchor="middle" fill="#D4D4D4" fontSize="10" fontFamily="sans-serif">
          Nginx Proxy Manager
        </text>
        <text x="256" y="117" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="monospace">
          + CrowdSec IDS
        </text>

        {/* Node 3: Authelia SSO */}
        <rect x="378" y="55" width="126" height="80" fill="#111111" stroke="#A3A3A3" strokeWidth="1.5" />
        <text x="441" y="85" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="monospace">
          Authelia SSO
        </text>
        <text x="441" y="104" textAnchor="middle" fill="#D4D4D4" fontSize="10" fontFamily="sans-serif">
          Forward Auth
        </text>
        <text x="441" y="120" textAnchor="middle" fill="#A3A3A3" fontSize="9.5" fontFamily="monospace">
          Zero-Trust Gate
        </text>

        {/* Node 4a: Media Stack */}
        <rect x="538" y="18" width="130" height="44" fill="#1D1D1D" stroke="#555555" strokeWidth="1.2" />
        <text x="603" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="monospace">
          Media (NVENC)
        </text>
        <text x="603" y="53" textAnchor="middle" fill="#A3A3A3" fontSize="9.5" fontFamily="sans-serif">
          GPU Transcoding
        </text>

        {/* Node 4b: Storage & VPN */}
        <rect x="538" y="73" width="130" height="44" fill="#1D1D1D" stroke="#555555" strokeWidth="1.2" />
        <text x="603" y="93" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="monospace">
          Storage &amp; VPN
        </text>
        <text x="603" y="108" textAnchor="middle" fill="#A3A3A3" fontSize="9.5" fontFamily="sans-serif">
          WireGuard Egress
        </text>

        {/* Node 4c: Backups & Logs */}
        <rect x="538" y="128" width="130" height="44" fill="#1D1D1D" stroke="#555555" strokeWidth="1.2" />
        <text x="603" y="148" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="monospace">
          Monitoring
        </text>
        <text x="603" y="163" textAnchor="middle" fill="#A3A3A3" fontSize="9.5" fontFamily="sans-serif">
          Automated Backups
        </text>
      </svg>
    </div>
  );
}
