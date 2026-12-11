"use client";

import Link from "next/link";
import { Instrument_Serif } from "next/font/google";
import { useEffect, useState } from "react";
import { ArrowRight, Check, ChevronRight, Code2, FolderTree, Github, Globe2, Laptop, Radio, Server, ShieldCheck, SlidersHorizontal, X } from "lucide-react";
import styles from "./landing.module.css";
import { ImpulseMark } from "@/components/impulse-mark";
import { PixelWave } from "@/components/pixel-wave";

const GITHUB_URL = "https://github.com/Somilg11/impulse";

const quoteFont = Instrument_Serif({ weight: "400", style: "italic", subsets: ["latin"], display: "swap" });
const heroFont = Instrument_Serif({ weight: "400", style: "normal", subsets: ["latin"], display: "swap" });

/* --------------------------------------------------------------------------
 * Small presentational primitives.
 *
 * The chrome is built from translucent white hairlines rather than opaque grey
 * borders, so panels read correctly against true black, and radii are generous.
 * Both are what make an interface feel native on macOS rather than webby.
 * ------------------------------------------------------------------------ */

function Panel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`${styles.panel} rounded-2xl bg-gradient-to-b from-white/[0.055] to-white/[0.015] p-px ${className}`}
    >
      <div className="h-full rounded-[15px] bg-ink-raised">{children}</div>
    </div>
  );
}

function MethodTag({ method }: { method: string }) {
  const tone: Record<string, string> = {
    GET: "text-method-get",
    POST: "text-method-post",
    PUT: "text-method-put",
    PATCH: "text-method-patch",
    DELETE: "text-method-delete",
  };
  return (
    <span className={`font-mono text-[10px] font-semibold ${tone[method] ?? "text-zinc-500"}`}>
      {method}
    </span>
  );
}

const features = [
  { icon: Globe2, title: "REST requests", description: "Send requests from your browser or through the server proxy.", sample: ["GET", "/v1/customers", "200 OK"] },
  { icon: Radio, title: "WebSockets", description: "Connect, send messages, and follow the conversation in real time.", sample: ["CONNECTED", "wss://api.example.com", "● LIVE"] },
  { icon: SlidersHorizontal, title: "Environments", description: "Switch between local, staging, and production with reusable variables.", sample: ["STAGING", "{{baseUrl}}", "→ API"] },
  { icon: Check, title: "Response tests", description: "Check status, timing, headers, and JSON paths without writing scripts.", sample: ["PASS", "status equals 200", "✓"] },
  { icon: FolderTree, title: "Shared collections", description: "Organize requests into folders and share them with your workspace.", sample: ["TEAM", "Payments / Charges", "↗"] },
  { icon: Code2, title: "Export as code", description: "Turn a request into a snippet you can share or run elsewhere.", sample: ["cURL", "curl -X POST ...", "</>"] },
];

function WorkspacePrompt() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    const onScroll = () => {
      if (window.scrollY > 700) setVisible(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [dismissed]);

  if (!visible || dismissed) return null;
  return (
    <aside className={styles.prompt} aria-label="Explore Impulse">
      <button className={styles.promptClose} aria-label="Dismiss workspace prompt" onClick={() => setDismissed(true)}><X size={17} /></button>
      <span className={styles.promptMark} aria-hidden="true"><ImpulseMark /></span>
      <h2>Ready to send a request?</h2>
      <p>Open your workspace and bring your APIs together.</p>
      <div className={styles.promptLinks}>
        <Link href={GITHUB_URL} target="_blank"><Github size={16} /> GitHub</Link>
        <Link href="/docs">Read the docs</Link>
      </div>
      <Link href="/sign-in" className={styles.primaryButton}>Open workspace <ArrowRight size={16} /></Link>
    </aside>
  );
}

/* ------------------------------------------------------------------ page */

export default function Home() {
  return (
    <div className={`${styles.landing} min-h-screen bg-ink text-white antialiased [--tight:-0.035em]`}>
      <PixelWave className={styles.pixelBanner} />
      {/* ------------------------------------------------------------- nav */}
      <header className={`${styles.header} ${styles.homeHeader}`}>
        <div className="mx-auto flex h-[72px] max-w-[1120px] items-center justify-between px-5">
          <Link href="/" className={styles.brandLink}>
            <span className={styles.logo}><ImpulseMark /></span>
            <span className="text-[17px] font-semibold tracking-[-0.03em]">impulse</span>
          </Link>

          <nav aria-label="Main navigation" className={styles.floatingNav}>
            <Link href="/docs" className={styles.floatingLink}>
              Docs
            </Link>
            <Link
              href={GITHUB_URL}
              target="_blank"
              className={`${styles.floatingLink} ${styles.githubNavLink}`}
            >
              GitHub
            </Link>
            <Link href="/sign-in" className={styles.navButton}>
              Open workspace <span aria-hidden="true">↗</span>
            </Link>
          </nav>
        </div>
      </header>

      {/* ------------------------------------------------------------ hero */}
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={`${styles.heroIntro} ${heroFont.className}`}>A collaborative API workspace</p>
          <h1 className={styles.headline}>Your APIs, <span className={styles.headlineIcon} aria-hidden="true"><ImpulseMark /></span> in sync.</h1>

          <p
            className="mt-2 max-w-[48rem] text-pretty text-[15px] leading-relaxed text-zinc-400"
          >
            Test REST and WebSocket APIs in the browser. Share collections with your
            team, switch environments in a keystroke, and still reach the server running
            on your laptop.
          </p>

          <div
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/sign-in"
              className={styles.primaryButton}
            >
              Open workspace <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/docs"
              className={styles.secondaryButton}
            >
              Read the docs
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

        {/* -------------------------------------------------- product shot */}
      <section className={styles.showcase}>
        <div className="mx-auto max-w-[1080px]">
          <h2 className="mb-8 text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.04em]">Inside the workspace</h2>
          <div className={styles.previewBorder}>
          <PixelWave className={styles.framePixels} variant="frame" />
          <div className="rounded-[18px] bg-gradient-to-b from-white/[0.09] to-white/[0.02] p-px shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)]">
            <div className="overflow-hidden rounded-[17px] bg-[#0c0f16]">
              {/* title bar */}
              <div className="flex h-9 items-center gap-2 border-b border-hairline px-4">
                <span className="h-[11px] w-[11px] rounded-full bg-[#ff5f57]" />
                <span className="h-[11px] w-[11px] rounded-full bg-[#febc2e]" />
                <span className="h-[11px] w-[11px] rounded-full bg-[#28c840]" />
                <span className="mx-auto text-[11px] text-zinc-500">Payments · Staging</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[196px_1fr]">
                {/* sidebar */}
                <aside className="hidden flex-col border-r border-hairline p-3 md:flex">
                  <div className="mb-3 flex items-center justify-between px-1">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-600">
                      Collections
                    </span>
                    <span className="text-[13px] leading-none text-zinc-600">+</span>
                  </div>

                  <div className="flex items-center gap-1.5 rounded-md px-2 py-[5px] text-[12px] text-zinc-300">
                    <ChevronRight className="h-3 w-3 rotate-90 text-zinc-600" />
                    Payments
                    <span className="ml-auto text-[10px] text-zinc-600">4</span>
                  </div>

                  <div className="ml-3 flex flex-col gap-px">
                    {[
                      { m: "POST", n: "Create charge", on: true },
                      { m: "GET", n: "List charges" },
                      { m: "POST", n: "Refund" },
                      { m: "DELETE", n: "Remove card" },
                    ].map((r) => (
                      <div
                        key={r.n}
                        className={`flex items-center gap-2 rounded-md px-2 py-[5px] ${
                          r.on ? "bg-brand/[0.16]" : ""
                        }`}
                      >
                        <MethodTag method={r.m} />
                        <span
                          className={`truncate text-[12px] ${
                            r.on ? "text-white" : "text-zinc-500"
                          }`}
                        >
                          {r.n}
                        </span>
                      </div>
                    ))}
                  </div>
                </aside>

                {/* main */}
                <div className="flex flex-col">
                  <div className="flex items-center gap-2 border-b border-hairline p-3">
                    <span className="rounded-md bg-method-post/10 px-2 py-1 font-mono text-[11px] font-semibold text-method-post">
                      POST
                    </span>
                    <div className="flex-1 truncate rounded-lg border border-hairline bg-black/40 px-3 py-[7px] font-mono text-[12px] text-zinc-300">
                      <span className="text-brand">{"{{baseUrl}}"}</span>
                      <span className="text-zinc-500">/v1/charges</span>
                    </div>
                    <span className="rounded-lg bg-brand px-3.5 py-[7px] text-[12px] font-medium">
                      Send
                    </span>
                  </div>

                  <div className="flex items-center gap-5 border-b border-hairline px-3 py-2 font-mono text-[11px]">
                    <span className="text-[15px] font-semibold text-status-ok">200</span>
                    <span className="text-zinc-500">148 ms</span>
                    <span className="text-zinc-500">1.2 KB</span>
                    <span className="ml-auto text-zinc-600">browser</span>
                  </div>

                  <pre className="p-4 font-mono text-[12px] leading-[1.7] text-zinc-500">
{`{
  `}<span className="text-sky-300">&quot;id&quot;</span>{`: `}<span className="text-method-get">&quot;ch_3Nk9Xy2eZvKY&quot;</span>{`,
  `}<span className="text-sky-300">&quot;amount&quot;</span>{`: `}<span className="text-method-patch">2000</span>{`,
  `}<span className="text-sky-300">&quot;currency&quot;</span>{`: `}<span className="text-method-get">&quot;usd&quot;</span>{`,
  `}<span className="text-sky-300">&quot;status&quot;</span>{`: `}<span className="text-method-get">&quot;succeeded&quot;</span>{`
}`}
                  </pre>
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------- execution modes */}
      <section className="border-t border-hairline px-5 py-28 sm:py-36">
        <div className="mx-auto max-w-[1120px]">
          <div className="mx-auto max-w-[40rem] text-center">
            <p className="text-[13px] font-medium tracking-[0.06em] text-brand">
              EXECUTION MODES
            </p>
            <h2 className="mt-4 text-balance text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-[1.08] tracking-[var(--tight)]">
              Two ways to send.
              <br />
              You need both.
            </h2>
            <p className="mx-auto mt-6 max-w-[32rem] text-pretty text-[16px] leading-relaxed text-zinc-400">
              Send locally from your browser, or use the proxy when an API blocks
              cross-origin requests.
            </p>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-2">
            <Panel>
              <div className={styles.modeCard}>
                <div className={styles.modeTop}><span className={styles.modeIcon}><Laptop size={19} /></span><span>01 / BROWSER</span><span className={styles.modePill}>DIRECT</span></div>
                <h3>Straight from your machine</h3>
                <p>Reach <code>localhost</code>, private networks, and your VPN. Browser CORS rules still apply.</p>
                <div className={styles.modeDiagram}>
                  <div className={styles.modeRoute}><span><Laptop size={16} /> Browser</span><span className={styles.routeLine} /><span><Code2 size={16} /> localhost</span></div>
                  <div className={styles.modeResult}><span><i /> Request sent locally</span><strong>200 OK</strong></div>
                </div>
                <span className={styles.modeFoot}>Your cookies are never attached.</span>
              </div>
            </Panel>

            <Panel>
              <div className={`${styles.modeCard} ${styles.proxyCard}`}>
                <div className={styles.modeTop}><span className={styles.modeIcon}><Server size={19} /></span><span>02 / PROXY</span><span className={styles.modePill}>SERVER</span></div>
                <h3>Around CORS, safely</h3>
                <p>Send through the server to reach public APIs and see every response header.</p>
                <div className={styles.modeDiagram}>
                  <div className={styles.modeRoute}><span><Server size={16} /> Proxy</span><span className={styles.routeLine} /><span><Globe2 size={16} /> Public API</span></div>
                  <div className={styles.modeResult}><span><ShieldCheck size={13} /> Private addresses blocked</span><strong>PROTECTED</strong></div>
                </div>
                <span className={styles.modeFoot}>Rate limited, with time and size caps.</span>
              </div>
            </Panel>
          </div>

          <p className="mx-auto mt-10 max-w-[38rem] text-center text-[14px] leading-relaxed text-zinc-500">
            <span className="text-zinc-300">Auto</span> tries the browser first and falls
            back only when the request never completed. A real 404 is shown as a 404.
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------- bento */}
      <section className={styles.featureSection}>
        <div className={styles.patternFrame}>
          <PixelWave className={styles.framePixels} variant="frame" />
          <div className={styles.featureInner}>
            <p className={styles.kicker}>Everything in one workspace</p>
            <h2>Build it, send it, share it.</h2>
            <p className={styles.sectionIntro}>From the first request to the final response, keep your API workflow together.</p>
            <div className={styles.featureGrid}>
              {features.map(({ icon: Icon, title, description, sample }) => (
                <article className={styles.featureCard} key={title}>
                  <div className={styles.featureVisual} aria-hidden="true">
                    <Icon size={27} strokeWidth={1.5} />
                    <div className={styles.sampleLine}><span>{sample[0]}</span><span>{sample[1]}</span><span>{sample[2]}</span></div>
                  </div>
                  <div className={styles.featureText}><h3>{title}</h3><p>{description}</p></div>
                </article>
              ))}
            </div>
            <Link className={styles.textLink} href="/docs">Explore the docs <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- self-host */}
      <section className={styles.setup}>
        <div className={styles.setupHeading}>
          <div><p className={styles.kicker}>Open source</p><h2>Make yourself<br />at home.</h2></div>
          <p>Run Impulse on your own infrastructure. Start with the quickstart, configure your environment, and keep your API workspace close.</p>
        </div>
        <div className={styles.setupColumns}>
          <div className={styles.steps}>
            <div className={styles.step}><span>1</span><div><h3>Get the code</h3><p>Clone the repository and install the dependencies.</p><pre><code>git clone https://github.com/Somilg11/impulse.git{`\n`}cd impulse{`\n`}npm install</code></pre></div></div>
            <div className={styles.step}><span>2</span><div><h3>Set up and run</h3><p>Configure <code>.env</code> with your database and OAuth settings, then start the app.</p><pre><code>cp .env.example .env{`\n`}docker compose up -d{`\n`}npx prisma migrate dev{`\n`}npm run dev</code></pre></div></div>
            <Link href={GITHUB_URL} target="_blank" className={styles.textLink}>View the full quickstart <span aria-hidden="true">↗</span></Link>
          </div>
          <div className={styles.setupPreviewFrame}>
            <PixelWave className={styles.framePixels} variant="frame" />
            <div className={styles.setupPreview}>
              <span className={styles.setupBadge}>LOCAL WORKSPACE</span>
              <div className={styles.setupTerminal}><span>~</span> impulse <span>⌁</span><br /><br /><span>$</span> npm run dev<br /><br /><span className="text-method-get">✓</span> Ready on localhost:3000</div>
              <div className={styles.setupStatus}><span className={styles.statusDot} /> Your workspace, your infrastructure.</div>
              <p>Bring your own Postgres and sign in with GitHub or Google.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ desktop */}
      <section className="border-t border-hairline px-5 py-20">
        <div className="mx-auto flex max-w-[1120px] flex-col items-center justify-between gap-5 sm:flex-row">
          <div>
            <p className="text-[15px] font-medium text-zinc-300">
              A desktop app is coming.
            </p>
            <p className="mt-1.5 text-[14px] leading-relaxed text-zinc-500">
              Not built yet. Browser mode already reaches{" "}
              <span className="font-mono text-zinc-400">localhost</span> in the meantime.
            </p>
          </div>
          <Link
            href={GITHUB_URL}
            target="_blank"
            className="group inline-flex shrink-0 items-center gap-1.5 text-[14px] text-brand transition-opacity hover:opacity-80"
          >
            Watch for releases
            <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* ---------------------------------------------------------- cta */}
      <section className={styles.closing}>
        <div className={styles.closingContent}>
          <h2 className={quoteFont.className}>Good things start<br />with a single request.</h2>
          <p className={styles.closingCaption}>A LITTLE SPACE FOR BIG IDEAS</p>
          <div className={styles.creator}>
            <span className={styles.creatorMark}><ImpulseMark /></span>
            <span><strong>Built for curious builders.</strong><small>Made by Somil.</small></span>
          </div>
          <p className={styles.closingNote}>Made for the things you build next. <span aria-hidden="true">✳</span></p>
          <div className={styles.closingActions}>
            <Link href={GITHUB_URL} target="_blank"><Github size={15} /> View on GitHub <span aria-hidden="true">↗</span></Link>
            <Link href="/docs"><Code2 size={15} /> Explore docs <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <div className={styles.earthStage}>
          <div className={styles.earth} aria-hidden="true" />
          <svg className={styles.satellite} viewBox="0 0 64 48" fill="none" aria-hidden="true">
            <path d="M27 20 10 14l-6 17 17 6 5-15m11 3 17 6 6-17-17-6-5 15" fill="#174978" stroke="#69abff" strokeWidth="2" />
            <path d="m11 20 13 5M9 25l13 5m-7-13-5 16m38-19-5 15m-2-12 13 5m-15 0 13 5" stroke="#82b9ff" strokeWidth="1" />
            <path d="m27 17 13 5-5 15-13-5z" fill="#d3e9ff" stroke="#73b2ff" strokeWidth="2" />
            <path d="m34 18 4-9m-6-1c2 3 6 5 9 3" stroke="#a7d3ff" strokeWidth="2" strokeLinecap="round" />
            <circle cx="38" cy="8" r="2" fill="#b8dcff" />
          </svg>
          <Link href="/sign-in" className={styles.earthAction}>Start building with impulse <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <WorkspacePrompt />
    </div>
  );
}
