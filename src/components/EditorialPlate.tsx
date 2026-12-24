import type { PlateVariant } from "@/data/projects";

interface EditorialPlateProps {
  variant: PlateVariant;
  caption: string;
  dark?: boolean;
}

export function EditorialPlate({
  variant,
  caption,
  dark = false,
}: EditorialPlateProps) {
  const stroke = dark ? "#F6F4EF" : "#111110";
  const mutedStroke = dark ? "rgba(246,244,239,0.28)" : "rgba(17,17,16,0.25)";

  return (
    <figure className="group relative overflow-hidden border border-rule-strong bg-paper-alt/60">
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden ${
          dark ? "bg-ink editorial-grid-bg-dark" : "bg-paper editorial-grid-bg"
        }`}
      >
        <svg
          viewBox="0 0 640 400"
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          aria-hidden="true"
        >
          {/* Outer registration marks */}
          <line x1="24" y1="24" x2="48" y2="24" stroke={mutedStroke} strokeWidth="1" />
          <line x1="24" y1="24" x2="24" y2="48" stroke={mutedStroke} strokeWidth="1" />
          <line x1="616" y1="24" x2="592" y2="24" stroke={mutedStroke} strokeWidth="1" />
          <line x1="616" y1="24" x2="616" y2="48" stroke={mutedStroke} strokeWidth="1" />
          <line x1="24" y1="376" x2="48" y2="376" stroke={mutedStroke} strokeWidth="1" />
          <line x1="24" y1="376" x2="24" y2="352" stroke={mutedStroke} strokeWidth="1" />
          <line x1="616" y1="376" x2="592" y2="376" stroke={mutedStroke} strokeWidth="1" />
          <line x1="616" y1="376" x2="616" y2="352" stroke={mutedStroke} strokeWidth="1" />

          {variant === "trade" && (
            <g>
              {/* Paper-trading order book, simulated equity curve & limit matching */}
              <rect x="64" y="68" width="512" height="256" fill="none" stroke={stroke} strokeWidth="1.2" />
              <line x1="64" y1="112" x2="576" y2="112" stroke={stroke} strokeWidth="1" />
              <line x1="378" y1="112" x2="378" y2="324" stroke={stroke} strokeWidth="1" />
              <text x="84" y="95" fill={stroke} fontSize="10" fontFamily="monospace">
                TRADEBRO · SIMULATED MARKET + LIMIT ENGINE
              </text>
              {/* Simulated price curve */}
              <line x1="84" y1="176" x2="356" y2="176" stroke={mutedStroke} strokeWidth="1" strokeDasharray="3 4" />
              <line x1="84" y1="242" x2="356" y2="242" stroke={mutedStroke} strokeWidth="1" strokeDasharray="3 4" />
              <polyline
                points="88,266 124,252 158,260 194,218 230,226 268,176 306,188 352,142"
                fill="none"
                stroke={stroke}
                strokeWidth="1.6"
              />
              <circle cx="352" cy="142" r="4" fill={stroke} />
              <text x="84" y="302" fill={mutedStroke} fontSize="9" fontFamily="monospace">
                7D / 30D / 90D · LINE | CANDLESTICK
              </text>
              {/* Order ticket & ledger */}
              <text x="398" y="146" fill={stroke} fontSize="10" fontFamily="monospace">ORDER EXECUTION</text>
              <rect x="398" y="162" width="74" height="24" fill={stroke} stroke={stroke} strokeWidth="1" />
              <text x="412" y="178" fill="#F6F4EF" fontSize="9" fontFamily="monospace">MARKET</text>
              <rect x="480" y="162" width="74" height="24" fill="none" stroke={stroke} strokeWidth="1" />
              <text x="498" y="178" fill={stroke} fontSize="9" fontFamily="monospace">LIMIT</text>
              <line x1="398" y1="206" x2="554" y2="206" stroke={mutedStroke} strokeWidth="1" />
              <text x="398" y="232" fill={mutedStroke} fontSize="9" fontFamily="monospace">PRISMA $TRANSACTION</text>
              <text x="398" y="256" fill={mutedStroke} fontSize="9" fontFamily="monospace">IDEMPOTENCY KEY</text>
              <text x="398" y="280" fill={mutedStroke} fontSize="9" fontFamily="monospace">+₹250 /LEARN REWARD</text>
            </g>
          )}

          {variant === "conclave" && (
            <g>
              {/* Round-based networking table geometry & live round control */}
              <rect x="64" y="68" width="512" height="256" fill="none" stroke={stroke} strokeWidth="1.2" />
              <line x1="64" y1="112" x2="576" y2="112" stroke={stroke} strokeWidth="1" />
              <line x1="334" y1="112" x2="334" y2="324" stroke={stroke} strokeWidth="1" />
              <text x="84" y="95" fill={stroke} fontSize="10" fontFamily="monospace">
                1-2-1 CONCLAVE · ROUND-BASED NETWORKING
              </text>
              {/* Table & seated participant nodes */}
              <circle cx="198" cy="218" r="42" fill="none" stroke={stroke} strokeWidth="1.2" />
              <text x="174" y="222" fill={stroke} fontSize="10" fontFamily="monospace">TABLE 01</text>
              {[0, 60, 120, 180, 240, 300].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                const cx = 198 + Math.cos(rad) * 68;
                const cy = 218 + Math.sin(rad) * 68;
                return (
                  <g key={deg}>
                    <line x1={198 + Math.cos(rad) * 42} y1={218 + Math.sin(rad) * 42} x2={cx} y2={cy} stroke={mutedStroke} strokeWidth="1" />
                    <circle cx={cx} cy={cy} r="7" fill={deg === 0 ? stroke : "#F6F4EF"} stroke={stroke} strokeWidth="1.2" />
                  </g>
                );
              })}
              {/* Admin round control + bulk XLSX */}
              <text x="356" y="148" fill={stroke} fontSize="10" fontFamily="monospace">LIVE ROUND CONTROL</text>
              <rect x="356" y="164" width="60" height="24" fill={stroke} stroke={stroke} strokeWidth="1" />
              <text x="369" y="180" fill="#F6F4EF" fontSize="9" fontFamily="monospace">START</text>
              <rect x="424" y="164" width="60" height="24" fill="none" stroke={stroke} strokeWidth="1" />
              <text x="437" y="180" fill={stroke} fontSize="9" fontFamily="monospace">PAUSE</text>
              <rect x="492" y="164" width="60" height="24" fill="none" stroke={stroke} strokeWidth="1" />
              <text x="508" y="180" fill={stroke} fontSize="9" fontFamily="monospace">STOP</text>
              <line x1="356" y1="210" x2="552" y2="210" stroke={mutedStroke} strokeWidth="1" />
              <text x="356" y="236" fill={mutedStroke} fontSize="10" fontFamily="monospace">XLSX BULK ASSIGNMENTS</text>
              <text x="356" y="262" fill={mutedStroke} fontSize="10" fontFamily="monospace">TABLE REFERRALS + NOTES</text>
              <text x="356" y="288" fill={mutedStroke} fontSize="10" fontFamily="monospace">PRISMA PG · NEXTAUTH V5</text>
            </g>
          )}

          {variant === "myra" && (
            <g>
              {/* Commerce checkout flow + email + push */}
              <rect x="74" y="88" width="140" height="214" fill="none" stroke={stroke} strokeWidth="1.2" />
              <rect x="250" y="88" width="140" height="214" fill="none" stroke={stroke} strokeWidth="1.2" />
              <rect x="426" y="88" width="140" height="214" fill={stroke} stroke={stroke} strokeWidth="1.2" />
              <text x="92" y="120" fill={stroke} fontSize="10" fontFamily="monospace">01 NEXTAUTH</text>
              <line x1="92" y1="138" x2="196" y2="138" stroke={mutedStroke} strokeWidth="1" />
              <text x="92" y="168" fill={mutedStroke} fontSize="9" fontFamily="monospace">PRISMA PG</text>
              <text x="92" y="190" fill={mutedStroke} fontSize="9" fontFamily="monospace">ZOD SCHEMA</text>

              <text x="268" y="120" fill={stroke} fontSize="10" fontFamily="monospace">02 RAZORPAY</text>
              <line x1="268" y1="138" x2="372" y2="138" stroke={mutedStroke} strokeWidth="1" />
              <rect x="268" y="158" width="104" height="36" fill="none" stroke={stroke} strokeWidth="1" />
              <text x="282" y="180" fill={stroke} fontSize="9" fontFamily="monospace">CHECKOUT</text>
              <text x="268" y="224" fill={mutedStroke} fontSize="9" fontFamily="monospace">LENIS SCROLL</text>

              <text x="444" y="120" fill="#F6F4EF" fontSize="10" fontFamily="monospace">03 RESEND</text>
              <line x1="444" y1="138" x2="548" y2="138" stroke="rgba(246,244,239,0.3)" strokeWidth="1" />
              <text x="444" y="168" fill="rgba(246,244,239,0.8)" fontSize="9" fontFamily="monospace">REACT EMAIL</text>
              <text x="444" y="190" fill="rgba(246,244,239,0.8)" fontSize="9" fontFamily="monospace">WEB PUSH</text>
              <text x="74" y="346" fill={mutedStroke} fontSize="10" fontFamily="monospace">
                HACKBOATS-LMS · MYRA PRODUCTION BUILD
              </text>
            </g>
          )}

          {variant === "internx" && (
            <g>
              {/* Student enrollment, Razorpay checkout & exam modules */}
              <rect x="64" y="68" width="512" height="256" fill="none" stroke={stroke} strokeWidth="1.2" />
              <line x1="64" y1="112" x2="576" y2="112" stroke={stroke} strokeWidth="1" />
              <line x1="256" y1="112" x2="256" y2="324" stroke={stroke} strokeWidth="1" />
              <text x="84" y="95" fill={stroke} fontSize="10" fontFamily="monospace">
                INTERNX · COHORT + EXAM + ENROLLMENT
              </text>
              <text x="84" y="148" fill={stroke} fontSize="10" fontFamily="monospace">01 /DASHBOARD</text>
              <text x="84" y="182" fill={stroke} fontSize="10" fontFamily="monospace">02 /EXAM</text>
              <text x="84" y="216" fill={stroke} fontSize="10" fontFamily="monospace">03 /ADMIN</text>
              <text x="84" y="250" fill={mutedStroke} fontSize="10" fontFamily="monospace">04 /AUTH</text>

              <rect x="284" y="138" width="124" height="62" fill="none" stroke={stroke} strokeWidth="1.1" />
              <text x="298" y="164" fill={stroke} fontSize="9" fontFamily="monospace">COURSES</text>
              <text x="298" y="184" fill={mutedStroke} fontSize="9" fontFamily="monospace">AI · PYTHON · ROBO</text>

              <rect x="424" y="138" width="128" height="62" fill={stroke} stroke={stroke} strokeWidth="1.1" />
              <text x="438" y="164" fill="#F6F4EF" fontSize="9" fontFamily="monospace">RAZORPAY</text>
              <text x="438" y="184" fill="rgba(246,244,239,0.75)" fontSize="9" fontFamily="monospace">ENROLL + RENEW</text>

              <line x1="284" y1="228" x2="552" y2="228" stroke={mutedStroke} strokeWidth="1" />
              <text x="284" y="256" fill={mutedStroke} fontSize="9" fontFamily="monospace">PRISMA POSTGRES · IOREDIS · XLSX</text>
              <text x="284" y="280" fill={mutedStroke} fontSize="9" fontFamily="monospace">NEXTAUTH + JOSE SESSION</text>
            </g>
          )}

          {variant === "traction" && (
            <g>
              {/* Geospatial Leaflet atlas + Recharts green-tool analytics */}
              <rect x="64" y="68" width="512" height="256" fill="none" stroke={stroke} strokeWidth="1.2" />
              <line x1="64" y1="112" x2="576" y2="112" stroke={stroke} strokeWidth="1" />
              <line x1="348" y1="112" x2="348" y2="324" stroke={stroke} strokeWidth="1" />
              <text x="84" y="95" fill={stroke} fontSize="10" fontFamily="monospace">
                TRACTION · /ATLAS + /GREEN-TOOL
              </text>
              {/* Map cluster nodes */}
              <circle cx="152" cy="194" r="34" fill="none" stroke={mutedStroke} strokeWidth="1" strokeDasharray="3 3" />
              <circle cx="152" cy="194" r="14" fill={stroke} />
              <text x="145" y="198" fill="#F6F4EF" fontSize="9" fontFamily="monospace">12</text>
              <circle cx="246" cy="166" r="10" fill="none" stroke={stroke} strokeWidth="1.2" />
              <circle cx="272" cy="242" r="18" fill="none" stroke={mutedStroke} strokeWidth="1" />
              <circle cx="272" cy="242" r="8" fill={stroke} />
              <line x1="152" y1="194" x2="246" y2="166" stroke={mutedStroke} strokeWidth="1" />
              <line x1="152" y1="194" x2="272" y2="242" stroke={mutedStroke} strokeWidth="1" />
              <text x="84" y="298" fill={mutedStroke} fontSize="9" fontFamily="monospace">
                LEAFLET · REACT-LEAFLET-CLUSTER
              </text>
              {/* Recharts bars & export */}
              <text x="368" y="144" fill={stroke} fontSize="10" fontFamily="monospace">RECHARTS + EXPORTS</text>
              {[32, 54, 42, 74, 62, 88].map((h, idx) => (
                <rect
                  key={idx}
                  x={372 + idx * 28}
                  y={252 - h}
                  width="16"
                  height={h}
                  fill={idx === 5 ? stroke : "none"}
                  stroke={stroke}
                  strokeWidth="1.1"
                />
              ))}
              <line x1="368" y1="252" x2="550" y2="252" stroke={stroke} strokeWidth="1" />
              <text x="368" y="286" fill={mutedStroke} fontSize="9" fontFamily="monospace">
                JSPDF · XLSX · ZUSTAND · MONGOOSE
              </text>
            </g>
          )}

          {variant === "ai-caller" && (
            <g>
              <rect x="64" y="92" width="106" height="44" fill="none" stroke={stroke} strokeWidth="1.2" />
              <rect x="210" y="92" width="106" height="44" fill="none" stroke={stroke} strokeWidth="1.2" />
              <rect x="356" y="92" width="106" height="44" fill="none" stroke={stroke} strokeWidth="1.2" />
              <rect x="502" y="92" width="74" height="44" fill="none" stroke={stroke} strokeWidth="1.2" />
              <line x1="170" y1="114" x2="210" y2="114" stroke={stroke} strokeWidth="1.2" />
              <line x1="316" y1="114" x2="356" y2="114" stroke={stroke} strokeWidth="1.2" />
              <line x1="462" y1="114" x2="502" y2="114" stroke={stroke} strokeWidth="1.2" />
              <text x="82" y="118" fill={stroke} fontSize="10" fontFamily="monospace">TWILIO SIP</text>
              <text x="234" y="118" fill={stroke} fontSize="10" fontFamily="monospace">LIVEKIT</text>
              <text x="372" y="118" fill={stroke} fontSize="10" fontFamily="monospace">SARVAM STT</text>
              <text x="518" y="118" fill={stroke} fontSize="10" fontFamily="monospace">GROQ</text>

              <line x1="64" y1="258" x2="576" y2="258" stroke={mutedStroke} strokeWidth="1" />
              {[
                18, 34, 52, 26, 78, 96, 44, 62, 110, 84, 38, 66, 92, 54, 28,
                74, 102, 46, 32, 60, 88, 40, 22, 48, 30,
              ].map((h, i) => (
                <line
                  key={i}
                  x1={84 + i * 19}
                  y1={258 - h / 2}
                  x2={84 + i * 19}
                  y2={258 + h / 2}
                  stroke={stroke}
                  strokeWidth="2"
                />
              ))}
              <text x="64" y="346" fill={mutedStroke} fontSize="10" fontFamily="monospace">
                REAL-TIME TELUGU VOICE AGENT · BULBUL:V2
              </text>
            </g>
          )}

          {variant === "stock-charts" && (
            <g>
              <line x1="72" y1="76" x2="72" y2="318" stroke={mutedStroke} strokeWidth="1" />
              <line x1="72" y1="318" x2="568" y2="318" stroke={mutedStroke} strokeWidth="1" />
              <line x1="72" y1="150" x2="568" y2="150" stroke={mutedStroke} strokeWidth="1" strokeDasharray="3 4" />
              <line x1="72" y1="230" x2="568" y2="230" stroke={mutedStroke} strokeWidth="1" strokeDasharray="3 4" />
              {[
                { x: 112, high: 190, low: 270, top: 210, h: 40, filled: true },
                { x: 152, high: 175, low: 245, top: 190, h: 36, filled: false },
                { x: 192, high: 145, low: 225, top: 165, h: 42, filled: false },
                { x: 232, high: 160, low: 235, top: 178, h: 32, filled: true },
                { x: 272, high: 120, low: 205, top: 138, h: 44, filled: false },
                { x: 312, high: 110, low: 185, top: 126, h: 34, filled: false },
                { x: 352, high: 132, low: 212, top: 146, h: 46, filled: true },
                { x: 392, high: 104, low: 184, top: 118, h: 40, filled: false },
                { x: 432, high: 88, low: 162, top: 102, h: 38, filled: false },
                { x: 472, high: 96, low: 174, top: 114, h: 40, filled: true },
                { x: 512, high: 78, low: 146, top: 92, h: 34, filled: false },
              ].map((c, idx) => (
                <g key={idx}>
                  <line x1={c.x} y1={c.high} x2={c.x} y2={c.low} stroke={stroke} strokeWidth="1.2" />
                  <rect
                    x={c.x - 9}
                    y={c.top}
                    width="18"
                    height={c.h}
                    fill={c.filled ? stroke : "#F6F4EF"}
                    stroke={stroke}
                    strokeWidth="1.2"
                  />
                  <rect
                    x={c.x - 6}
                    y={318 - (c.h % 28) - 12}
                    width="12"
                    height={(c.h % 28) + 12}
                    fill={mutedStroke}
                  />
                </g>
              ))}
              <text x="84" y="64" fill={stroke} fontSize="10" fontFamily="monospace">
                WS://FASTAPI/STREAM · OHLC + VOL
              </text>
            </g>
          )}

          {variant === "hr-portal" && (
            <g>
              <rect x="64" y="68" width="512" height="256" fill="none" stroke={stroke} strokeWidth="1.2" />
              <line x1="64" y1="116" x2="576" y2="116" stroke={stroke} strokeWidth="1" />
              <line x1="216" y1="116" x2="216" y2="324" stroke={stroke} strokeWidth="1" />
              <line x1="216" y1="186" x2="576" y2="186" stroke={mutedStroke} strokeWidth="1" />
              <line x1="216" y1="255" x2="576" y2="255" stroke={mutedStroke} strokeWidth="1" />
              <line x1="396" y1="116" x2="396" y2="324" stroke={mutedStroke} strokeWidth="1" />
              <text x="82" y="96" fill={stroke} fontSize="10" fontFamily="monospace">
                ADMIN · MANAGER · EMPLOYEE RBAC
              </text>
              <text x="82" y="154" fill={stroke} fontSize="10" fontFamily="monospace">01 DIRECTORY</text>
              <text x="82" y="182" fill={mutedStroke} fontSize="10" fontFamily="monospace">02 ATTENDANCE</text>
              <text x="82" y="210" fill={mutedStroke} fontSize="10" fontFamily="monospace">03 PAYROLL</text>
              <text x="82" y="238" fill={mutedStroke} fontSize="10" fontFamily="monospace">04 ONBOARDING</text>
              <text x="236" y="156" fill={stroke} fontSize="10" fontFamily="monospace">MONGODB PERSISTENCE</text>
              <text x="416" y="156" fill={stroke} fontSize="10" fontFamily="monospace">JWT AUTH</text>
              <text x="236" y="224" fill={mutedStroke} fontSize="10" fontFamily="monospace">LEAVE REQUEST LEDGER</text>
              <text x="416" y="224" fill={mutedStroke} fontSize="10" fontFamily="monospace">PERFORMANCE</text>
            </g>
          )}

          {variant === "voice-notes" && (
            <g>
              <circle cx="152" cy="200" r="64" fill="none" stroke={mutedStroke} strokeWidth="1" strokeDasharray="3 3" />
              <circle cx="152" cy="200" r="42" fill="none" stroke={stroke} strokeWidth="1.2" />
              <circle cx="152" cy="200" r="14" fill={stroke} />
              <line x1="254" y1="126" x2="564" y2="126" stroke={stroke} strokeWidth="1.5" />
              <line x1="254" y1="158" x2="532" y2="158" stroke={stroke} strokeWidth="1.2" />
              <line x1="254" y1="190" x2="554" y2="190" stroke={mutedStroke} strokeWidth="1.2" />
              <line x1="254" y1="222" x2="492" y2="222" stroke={mutedStroke} strokeWidth="1.2" />
              <line x1="254" y1="254" x2="440" y2="254" stroke={mutedStroke} strokeWidth="1.2" />
              <rect x="254" y="280" width="96" height="22" fill="none" stroke={stroke} strokeWidth="1" />
              <text x="266" y="295" fill={stroke} fontSize="9" fontFamily="monospace">TRANSCRIBING</text>
              <text x="88" y="346" fill={mutedStroke} fontSize="10" fontFamily="monospace">
                WEB SPEECH API · LOCAL STORAGE
              </text>
            </g>
          )}

          {variant === "polyfill-pal" && (
            <g>
              <rect x="246" y="68" width="148" height="36" fill="none" stroke={stroke} strokeWidth="1.2" />
              <text x="268" y="90" fill={stroke} fontSize="10" fontFamily="monospace">AST PROGRAM</text>
              <line x1="320" y1="104" x2="176" y2="164" stroke={stroke} strokeWidth="1" />
              <line x1="320" y1="104" x2="464" y2="164" stroke={stroke} strokeWidth="1" />
              <rect x="96" y="164" width="160" height="42" fill="none" stroke={stroke} strokeWidth="1.2" />
              <rect x="384" y="164" width="160" height="42" fill={stroke} stroke={stroke} strokeWidth="1.2" />
              <text x="116" y="189" fill={stroke} fontSize="10" fontFamily="monospace">WIDELY AVAILABLE</text>
              <text x="408" y="189" fill={dark ? "#111110" : "#F6F4EF"} fontSize="10" fontFamily="monospace">
                BASELINE WARN
              </text>
              <line x1="176" y1="206" x2="176" y2="278" stroke={mutedStroke} strokeWidth="1" />
              <line x1="464" y1="206" x2="464" y2="278" stroke={mutedStroke} strokeWidth="1" />
              <text x="96" y="302" fill={mutedStroke} fontSize="10" fontFamily="monospace">
                web-features · eslint.config.js
              </text>
            </g>
          )}
        </svg>
      </div>
      <figcaption className="flex items-center justify-between border-t border-rule px-4 py-2.5 font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
        <span>{caption}</span>
        <span>FIG. 1.0</span>
      </figcaption>
    </figure>
  );
}
