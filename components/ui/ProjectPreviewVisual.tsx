'use client';

import Image from 'next/image';
import type { ProjectVisualType } from '@/data/projects';

type ProjectPreviewVisualProps = {
  visualType: ProjectVisualType;
  title: string;
  imageSrc?: string;
  className?: string;
};

function AksaraCvVisual() {
  return (
    <div className="flex h-full w-full flex-col bg-brand-50 p-3.5 text-left dark:bg-[#0f1724] sm:p-4">
      {/* Mini app chrome */}
      <div className="mb-3 flex items-center justify-between rounded-xl border border-brand-200/80 bg-white px-3 py-2 shadow-sm dark:border-brand-400/20 dark:bg-[#162032]">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-brand-600 dark:bg-brand-400" />
          <span className="font-mono text-[11px] font-semibold text-foreground">
            AksaraCV · A4 Studio
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="rounded-full bg-brand-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-brand-800 dark:bg-brand-500/20 dark:text-brand-300">
            ATS 96/100
          </span>
          <span className="rounded-full bg-brand-600 px-2 py-0.5 text-[10px] font-medium text-white">
            PDF · DOCX
          </span>
        </div>
      </div>

      {/* Split pane */}
      <div className="grid flex-1 grid-cols-12 gap-3 overflow-hidden">
        {/* Editor pane */}
        <div className="col-span-5 flex flex-col justify-between rounded-xl border border-border/80 bg-white p-2.5 dark:border-brand-400/15 dark:bg-[#131c2b]">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-brand-700 dark:text-brand-300">
                Schema Validated
              </span>
              <span className="rounded bg-brand-100 px-1.5 py-0.5 font-mono text-[9px] text-brand-800 dark:bg-brand-500/20 dark:text-brand-300">
                Zod ✓
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="h-2 w-3/4 rounded bg-brand-200/90 dark:bg-brand-400/30" />
              <div className="h-5 rounded-md border border-border/80 bg-brand-50/70 px-2 py-1 font-mono text-[9px] text-muted-foreground dark:bg-[#0d1520]">
                Software Engineer
              </div>
              <div className="h-10 rounded-md border border-border/80 bg-brand-50/70 p-1.5 dark:bg-[#0d1520]">
                <div className="mb-1 h-1.5 w-11/12 rounded bg-muted-foreground/25" />
                <div className="mb-1 h-1.5 w-4/5 rounded bg-muted-foreground/20" />
                <div className="h-1.5 w-2/3 rounded bg-muted-foreground/20" />
              </div>
            </div>
          </div>
          <div className="mt-2 rounded-lg border border-brand-200/80 bg-brand-50 p-2 dark:border-brand-400/20 dark:bg-brand-500/10">
            <div className="flex items-center justify-between font-mono text-[9px] text-brand-800 dark:text-brand-300">
              <span>Keyword Match</span>
              <span className="font-semibold">14 / 15</span>
            </div>
            <div className="mt-1 flex gap-1">
              <span className="rounded bg-white px-1.5 py-0.5 text-[8px] font-medium text-brand-700 dark:bg-[#131c2b] dark:text-brand-300">
                React
              </span>
              <span className="rounded bg-white px-1.5 py-0.5 text-[8px] font-medium text-brand-700 dark:bg-[#131c2b] dark:text-brand-300">
                TS
              </span>
              <span className="rounded bg-white px-1.5 py-0.5 text-[8px] font-medium text-brand-700 dark:bg-[#131c2b] dark:text-brand-300">
                Next.js
              </span>
            </div>
          </div>
        </div>

        {/* Live A4 preview pane */}
        <div className="col-span-7 flex flex-col rounded-xl border border-border/80 bg-white p-3 shadow-sm dark:border-brand-400/20 dark:bg-slate-900">
          <div className="border-b border-border/80 pb-2 text-center">
            <div className="mx-auto h-2.5 w-28 rounded bg-foreground/80" />
            <div className="mx-auto mt-1 h-1.5 w-36 rounded bg-brand-600/60 dark:bg-brand-400/60" />
          </div>
          <div className="mt-2.5 space-y-2">
            <div>
              <div className="mb-1 h-1.5 w-20 rounded bg-brand-600/80 dark:bg-brand-400/80" />
              <div className="space-y-1">
                <div className="h-1.5 w-full rounded bg-muted-foreground/25" />
                <div className="h-1.5 w-10/12 rounded bg-muted-foreground/20" />
              </div>
            </div>
            <div>
              <div className="mb-1 h-1.5 w-24 rounded bg-brand-600/80 dark:bg-brand-400/80" />
              <div className="space-y-1">
                <div className="h-1.5 w-full rounded bg-muted-foreground/25" />
                <div className="h-1.5 w-11/12 rounded bg-muted-foreground/20" />
                <div className="h-1.5 w-3/4 rounded bg-muted-foreground/20" />
              </div>
            </div>
            <div className="flex flex-wrap gap-1 pt-1">
              {['Zero Watermark', 'Harvard ATS', 'AI Co-Writer'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-brand-50 px-2 py-0.5 text-[8.5px] font-medium text-brand-800 dark:bg-brand-500/15 dark:text-brand-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SarConsoleVisual() {
  return (
    <div className="flex h-full w-full flex-col bg-[#0d1726] p-3.5 text-left text-slate-100 sm:p-4">
      {/* Telemetry header bar */}
      <div className="mb-3 flex items-center justify-between rounded-xl border border-brand-400/25 bg-[#132238] px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="font-mono text-[11px] font-semibold text-white">
            SAR Mission Console · IOS
          </span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px]">
          <span className="rounded bg-brand-500/25 px-2 py-0.5 text-brand-300">60 FPS</span>
          <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-emerald-300">11.4 ms</span>
        </div>
      </div>

      {/* Tactical grid + LAN nodes */}
      <div className="grid flex-1 grid-cols-12 gap-3 overflow-hidden">
        {/* Moving map SVG */}
        <div className="relative col-span-7 overflow-hidden rounded-xl border border-brand-400/20 bg-[#0a1220] p-2.5">
          <svg
            viewBox="0 0 220 140"
            className="h-full w-full"
            role="img"
            aria-label="Aviation SAR mission trajectory schematic"
          >
            <defs>
              <pattern id="sar-grid" width="22" height="22" patternUnits="userSpaceOnUse">
                <path
                  d="M 22 0 L 0 0 0 22"
                  fill="none"
                  stroke="rgba(102,157,246,0.16)"
                  strokeWidth="0.7"
                />
              </pattern>
            </defs>
            <rect width="220" height="140" fill="url(#sar-grid)" />
            {/* Search sector circle */}
            <circle
              cx="148"
              cy="56"
              r="34"
              fill="rgba(26,115,232,0.12)"
              stroke="#669df6"
              strokeDasharray="4 3"
              strokeWidth="1.2"
            />
            {/* Flight path */}
            <path
              d="M 24 114 Q 68 88 94 74 T 148 56 L 184 44"
              fill="none"
              stroke="#8ab4f8"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Waypoints */}
            <circle cx="24" cy="114" r="3.5" fill="#669df6" />
            <circle cx="94" cy="74" r="3.5" fill="#8ab4f8" />
            <circle cx="148" cy="56" r="5" fill="#34d399" />
            <text x="16" y="130" fill="#94a3b8" fontSize="8" fontFamily="monospace">
              BASE-01
            </text>
            <text x="128" y="34" fill="#93c5fd" fontSize="8" fontFamily="monospace">
              SAR SECTOR B
            </text>
          </svg>
          <div className="absolute bottom-2 left-2 rounded bg-[#132238]/90 px-2 py-0.5 font-mono text-[9px] text-brand-300">
            Leaflet · Live UDP Stream
          </div>
        </div>

        {/* Multi-rig LAN dispatcher stack */}
        <div className="col-span-5 flex flex-col justify-between gap-2">
          <div className="rounded-xl border border-brand-400/20 bg-[#132238] p-2.5">
            <div className="font-mono text-[9px] uppercase tracking-wider text-brand-300">
              Instructor PC
            </div>
            <div className="mt-1 text-[11px] font-semibold text-white">Electron + SQLite</div>
            <div className="mt-1 font-mono text-[9px] text-slate-400">REST API · WebSocket</div>
          </div>

          <div className="flex items-center justify-center font-mono text-[9px] text-brand-300">
            ↓ LAN JSON / UDP ↓
          </div>

          <div className="space-y-1.5">
            {['Rig-01 · C++ Win32 Agent', 'Rig-02 · X-Plane 12 SDK'].map((rig) => (
              <div
                key={rig}
                className="flex items-center justify-between rounded-lg border border-brand-400/20 bg-[#101c2e] px-2.5 py-1.5"
              >
                <span className="truncate font-mono text-[9.5px] text-slate-200">{rig}</span>
                <span className="ml-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function FeedPickerVisual() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-brand-50 p-3.5 text-left dark:bg-[#0f1724] sm:p-4">
      <div className="flex items-center justify-between rounded-xl border border-brand-200/80 bg-white px-3 py-2 shadow-sm dark:border-brand-400/20 dark:bg-[#162032]">
        <span className="font-mono text-[11px] font-semibold text-foreground">
          FeedPicker · Cloud Pipeline
        </span>
        <span className="rounded-full bg-brand-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-brand-800 dark:bg-brand-500/20 dark:text-brand-300">
          GCP Cloud Run
        </span>
      </div>

      {/* Pipeline architecture */}
      <div className="my-2.5 grid grid-cols-3 gap-2">
        {[
          { step: '01', name: 'Android App', sub: 'SME Reviews' },
          { step: '02', name: 'Node · Hapi.js', sub: 'REST + SQL' },
          { step: '03', name: 'LSTM Engine', sub: 'Cloud Build CI' },
        ].map((node) => (
          <div
            key={node.step}
            className="rounded-xl border border-brand-200/80 bg-white p-2.5 dark:border-brand-400/20 dark:bg-[#131c2b]"
          >
            <div className="font-mono text-[9px] font-semibold text-brand-600 dark:text-brand-300">
              {node.step}
            </div>
            <div className="mt-0.5 text-[11px] font-semibold text-foreground">{node.name}</div>
            <div className="text-[9.5px] text-muted-foreground">{node.sub}</div>
          </div>
        ))}
      </div>

      {/* Sentiment output summary */}
      <div className="rounded-xl border border-border/80 bg-white p-3 dark:border-brand-400/20 dark:bg-[#131c2b]">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10.5px] font-semibold text-foreground">
            Automated Sentiment Summary
          </span>
          <span className="font-mono text-[9.5px] text-brand-700 dark:text-brand-300">
            Bangkit Distinction
          </span>
        </div>
        <div className="space-y-1.5">
          {[
            { label: 'Positive Insights', pct: '74%', width: 'w-3/4', tone: 'bg-brand-600' },
            { label: 'Feature Requests', pct: '18%', width: 'w-1/4', tone: 'bg-brand-400' },
            { label: 'Service Issues', pct: '8%', width: 'w-1/12', tone: 'bg-brand-300' },
          ].map((row) => (
            <div key={row.label} className="flex items-center gap-2 text-[9.5px]">
              <span className="w-24 shrink-0 text-muted-foreground">{row.label}</span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-brand-100 dark:bg-brand-500/15">
                <div className={`h-full rounded-full ${row.width} ${row.tone}`} />
              </div>
              <span className="w-7 text-right font-mono font-semibold text-foreground">
                {row.pct}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SecondaryVisual({ visualType }: { visualType: ProjectVisualType }) {
  const presets: Record<
    Exclude<ProjectVisualType, 'aksaracv' | 'sar-console' | 'feedpicker'>,
    { badge: string; heading: string; pills: string[] }
  > = {
    'pantau-asn': {
      badge: 'Live · pantau-asn.nawawwow.my.id',
      heading: 'CPNS 2026 Radar · 24 Agencies & Passwordless Alerts',
      pills: ['Next.js 16', 'Neon PostgreSQL', 'Drizzle ORM'],
    },
    'resume-platform': {
      badge: 'SSOT · resume.json',
      heading: 'Modern A4 + Pure Harvard + OpenXML DOCX',
      pills: ['React 19', 'Tailwind v4', '2-Page A4 Print'],
    },
    minecraft: {
      badge: 'Linux VPS · Azure → GCP',
      heading: '68 Players · 5–8 Daily Active Users',
      pills: ['Cloud Migration', 'Shell Automation', '24/7 Uptime'],
    },
    community: {
      badge: 'wibu-ittp.or.id',
      heading: '211 Official Registered Community Members',
      pills: ['Events Hub', 'Member Portal', 'React + Node.js'],
    },
  };

  const preset =
    presets[visualType as Exclude<ProjectVisualType, 'aksaracv' | 'sar-console' | 'feedpicker'>] ??
    presets['resume-platform'];

  return (
    <div className="flex h-full w-full flex-col justify-between bg-brand-50 p-4 text-left dark:bg-[#0f1724]">
      <span className="w-fit rounded-full bg-brand-100 px-2.5 py-1 font-mono text-[10px] font-semibold text-brand-800 dark:bg-brand-500/20 dark:text-brand-300">
        {preset.badge}
      </span>
      <p className="font-display text-sm font-semibold leading-snug text-foreground">
        {preset.heading}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {preset.pills.map((pill) => (
          <span
            key={pill}
            className="rounded-lg border border-brand-200/80 bg-white px-2 py-0.5 text-[10px] font-medium text-brand-800 dark:border-brand-400/20 dark:bg-[#162032] dark:text-brand-300"
          >
            {pill}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ProjectPreviewVisual({
  visualType,
  title,
  imageSrc,
  className = '',
}: ProjectPreviewVisualProps) {
  if (imageSrc) {
    return (
      <div
        className={`relative h-full w-full overflow-hidden bg-brand-50 dark:bg-[#0f1724] ${className}`}
      >
        <Image
          src={imageSrc}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
          className="object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div className={`h-full w-full overflow-hidden ${className}`}>
      {visualType === 'aksaracv' && <AksaraCvVisual />}
      {visualType === 'sar-console' && <SarConsoleVisual />}
      {visualType === 'feedpicker' && <FeedPickerVisual />}
      {visualType !== 'aksaracv' && visualType !== 'sar-console' && visualType !== 'feedpicker' && (
        <SecondaryVisual visualType={visualType} />
      )}
    </div>
  );
}
