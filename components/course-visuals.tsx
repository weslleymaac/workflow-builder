"use client"

import type { ComponentType, ReactNode } from "react"
import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  Building2,
  Calendar,
  Check,
  Clock,
  Database,
  Eye,
  Filter,
  Flag,
  Folder,
  GitMerge,
  Hash,
  Key,
  Link2,
  List,
  Lock,
  Mail,
  Map,
  Play,
  Plus,
  Puzzle,
  Search,
  Server,
  Sparkles,
  Table2,
  Tag,
  Users,
  Zap,
} from "lucide-react"
import type { CourseLabeledNode, CourseVisual } from "@/lib/course-visuals"
import { cn } from "@/lib/utils"

const ICON_MAP: Record<string, ComponentType<{ className?: string; strokeWidth?: number }>> = {
  book: BookOpen,
  building: Building2,
  calendar: Calendar,
  chart: BarChart3,
  check: Check,
  clock: Clock,
  database: Database,
  eye: Eye,
  filter: Filter,
  flag: Flag,
  folder: Folder,
  hash: Hash,
  join: GitMerge,
  key: Key,
  link: Link2,
  list: List,
  lock: Lock,
  mail: Mail,
  map: Map,
  play: Play,
  plus: Plus,
  puzzle: Puzzle,
  search: Search,
  server: Server,
  sheet: Table2,
  shield: Lock,
  spark: Sparkles,
  table: Table2,
  tag: Tag,
  users: Users,
  warning: AlertTriangle,
  zap: Zap,
}

function CourseIcon({ name, className }: { name?: string; className?: string }) {
  const Icon = ICON_MAP[name ?? ""] ?? Sparkles
  return <Icon className={cn("h-3.5 w-3.5 shrink-0", className)} strokeWidth={2.2} />
}

function Card({
  children,
  className,
  delay,
  gold,
}: {
  children: ReactNode
  className?: string
  delay?: number
  gold?: boolean
}) {
  return (
    <div
      className={cn(
        "manual-step-bar rounded-xl border px-3 py-2.5 text-left",
        gold ? "border-[#d4b483]/35 bg-[#d4b483]/10" : "border-white/10 bg-white/[0.06]",
        className,
      )}
      style={delay !== undefined ? { animationDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  )
}

function MiniTable({
  name,
  columns,
  rows,
  columnKey,
  highlightRows,
  dimOthers,
}: {
  name: string
  columns: string[]
  rows: string[][]
  columnKey?: string
  highlightRows?: number[]
  dimOthers?: boolean
}) {
  const highlight = new Set(highlightRows ?? [])
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.04]">
      <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
        <CourseIcon name="table" className="text-[#d4b483]" />
        <span className="font-mono text-xs font-medium text-white/80">{name}</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[12rem] border-collapse text-left text-[11px]">
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={col}
                  className={cn(
                    "px-2.5 py-1.5 font-mono font-medium uppercase tracking-wide",
                    col === columnKey ? "text-[#d4b483]" : "text-white/45",
                  )}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => {
              const on = highlight.has(i)
              const dim = dimOthers ? !on : false
              return (
                <tr
                  key={`${name}-${i}`}
                  className={cn(
                    "border-t border-white/5",
                    on && "bg-[#d4b483]/10",
                    dim && "opacity-35",
                  )}
                >
                  {row.map((cell, c) => (
                    <td
                      key={`${name}-${i}-${c}`}
                      className={cn(
                        "whitespace-nowrap px-2.5 py-1.5 font-mono text-white/85",
                        columns[c] === columnKey && "text-[#d4b483]",
                      )}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function NodeCard({
  node,
  icon,
  gold,
  delay,
}: {
  node: CourseLabeledNode
  icon?: string
  gold?: boolean
  delay?: number
}) {
  return (
    <Card gold={gold} delay={delay} className="flex min-w-[7.5rem] flex-col items-center px-3 py-3 text-center">
      <CourseIcon name={icon ?? node.icon} className={gold ? "text-[#d4b483]" : "text-white/70"} />
      <p className="mt-1.5 text-xs font-medium text-white">{node.title}</p>
      {node.detail ? <p className="mt-0.5 text-[10px] text-white/45">{node.detail}</p> : null}
    </Card>
  )
}

export function CourseVisualView({ visual, active }: { visual: CourseVisual; active: boolean }) {
  const base = cn("manual-visual w-full max-w-lg px-4", active && "manual-visual-active")

  if (visual.type === "project") {
    return (
      <div className={cn(base, "flex flex-col gap-3")}>
        <MiniTable name="pessoas" columns={visual.people.columns} rows={visual.people.rows} />
        <MiniTable name="atividades" columns={visual.activities.columns} rows={visual.activities.rows} />
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className="mb-1.5 flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-white/40">
              <CourseIcon name="tag" className="text-[#d4b483]" /> Categorias
            </p>
            <div className="flex flex-wrap gap-1.5">
              {visual.categories.map((item) => (
                <span key={item} className="rounded-full border border-white/10 px-2 py-0.5 text-[11px] text-white/80">
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-1.5 flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-white/40">
              <CourseIcon name="flag" className="text-[#d4b483]" /> Status
            </p>
            <div className="flex flex-wrap gap-1.5">
              {visual.statuses.map((item) => (
                <span key={item} className="rounded-full border border-white/10 px-2 py-0.5 text-[11px] text-white/80">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (visual.type === "stack") {
    return (
      <div className={cn(base, "flex flex-col gap-2")}>
        {visual.items.map((item, i) => (
          <Card key={`${item.title}-${i}`} delay={i * 0.08} className="flex items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#d4b483]/15 text-[#d4b483]">
              <CourseIcon name={item.icon} />
            </span>
            <div>
              <p className="text-sm font-medium text-white">{item.title}</p>
              {item.detail ? <p className="text-xs text-white/50">{item.detail}</p> : null}
            </div>
          </Card>
        ))}
      </div>
    )
  }

  if (visual.type === "compare") {
    const pane = (side: { icon?: string; title: string; items: string[] }, i: number) => (
      <Card key={side.title} delay={i * 0.1} className="min-w-0 flex-1">
        <h3 className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[#d4b483]">
          <CourseIcon name={side.icon} />
          {side.title}
        </h3>
        <ul className="space-y-1.5">
          {side.items.map((item) => (
            <li key={item} className="text-xs leading-relaxed text-white/80">
              {item}
            </li>
          ))}
        </ul>
      </Card>
    )
    return (
      <div className={cn(base, "flex flex-col gap-2 sm:flex-row")}>
        {pane(visual.left, 0)}
        {pane(visual.right, 1)}
      </div>
    )
  }

  if (visual.type === "table") {
    return (
      <div className={base}>
        <MiniTable
          name={visual.name}
          columns={visual.columns}
          rows={visual.rows}
          columnKey={visual.key}
          highlightRows={visual.highlightRows}
          dimOthers={visual.dimOthers}
        />
      </div>
    )
  }

  if (visual.type === "types") {
    const fallbacks = ["sheet", "hash", "calendar", "check"]
    return (
      <div className={cn(base, "grid grid-cols-2 gap-2")}>
        {visual.items.map((item, i) => (
          <Card key={item.name} delay={i * 0.08} className="flex flex-col gap-1">
            <p className="flex items-center gap-1.5 text-xs font-medium text-white">
              <CourseIcon name={fallbacks[i] ?? "hash"} className="text-[#d4b483]" />
              {item.name}
            </p>
            <code className="font-mono text-sm text-[#d4b483]">{item.sample}</code>
            <span className="text-[11px] text-white/45">{item.hint}</span>
          </Card>
        ))}
      </div>
    )
  }

  if (visual.type === "flow") {
    return (
      <div className={cn(base, "flex flex-wrap items-center justify-center gap-1.5")}>
        {visual.items.map((item, i) => (
          <div key={`${item}-${i}`} className="flex items-center gap-1.5">
            <Card delay={i * 0.08} className="flex items-center gap-2 px-3 py-2">
              <CourseIcon name="play" className="text-[#d4b483]" />
              <strong className="text-xs font-medium text-white">{item}</strong>
            </Card>
            {i < visual.items.length - 1 ? <span className="text-white/30">→</span> : null}
          </div>
        ))}
      </div>
    )
  }

  if (visual.type === "rel") {
    return (
      <div className={cn(base, "flex flex-col items-center gap-3")}>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {visual.left.map((node, i) => (
            <NodeCard key={`l-${node.title}`} node={node} icon={node.icon ?? "users"} gold delay={i * 0.08} />
          ))}
          <span className="text-white/30">→</span>
          {visual.right.map((node, i) => (
            <NodeCard key={`r-${node.title}`} node={node} icon={node.icon ?? "list"} delay={0.1 + i * 0.08} />
          ))}
        </div>
        {visual.label ? <p className="text-xs text-white/45">{visual.label}</p> : null}
      </div>
    )
  }

  if (visual.type === "rel-1") {
    return (
      <div className={cn(base, "flex items-center justify-center gap-2")}>
        <NodeCard node={visual.left} icon="users" gold />
        <span className="text-white/30">↔</span>
        <NodeCard node={visual.right} icon="key" />
      </div>
    )
  }

  if (visual.type === "rel-n") {
    return (
      <div className={cn(base, "flex flex-col items-center gap-2")}>
        <NodeCard node={visual.parent} icon="users" gold />
        <span className="text-[11px] uppercase tracking-[0.14em] text-white/35">↓ 1 : N</span>
        <div className="flex flex-wrap justify-center gap-2">
          {visual.children.map((child, i) => (
            <NodeCard key={child.title} node={child} icon="list" delay={i * 0.08} />
          ))}
        </div>
      </div>
    )
  }

  if (visual.type === "rel-nn") {
    return (
      <div className={cn(base, "flex flex-col items-center gap-2")}>
        <div className="flex flex-wrap justify-center gap-2">
          {visual.left.map((node, i) => (
            <NodeCard key={node.title} node={node} icon="list" gold delay={i * 0.08} />
          ))}
        </div>
        <span className="text-[11px] uppercase tracking-[0.14em] text-white/35">N : N</span>
        <div className="flex flex-wrap justify-center gap-2">
          {visual.right.map((node, i) => (
            <NodeCard key={node.title} node={node} icon="tag" delay={i * 0.08} />
          ))}
        </div>
      </div>
    )
  }

  if (visual.type === "model") {
    return (
      <div className={cn(base, "flex flex-col items-center gap-2")}>
        {visual.rows.map((row, r) => (
          <div key={r} className="flex flex-col items-center gap-2">
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {row.map((node, i) => (
                <div key={`${node.title}-${i}`} className="flex items-center gap-1.5">
                  <NodeCard node={node} icon={node.icon ?? "table"} gold={r === 0} delay={(r + i) * 0.08} />
                  {i < row.length - 1 ? <span className="text-white/30">→</span> : null}
                </div>
              ))}
            </div>
            {r < visual.rows.length - 1 ? <span className="text-white/30">↓</span> : null}
          </div>
        ))}
      </div>
    )
  }

  if (visual.type === "kpis") {
    return (
      <div className={cn(base, "grid grid-cols-2 gap-2")}>
        {visual.items.map((item, i) => (
          <Card key={item.label} delay={i * 0.08} className="flex flex-col items-center py-4 text-center">
            <CourseIcon name={item.icon ?? "chart"} className="text-[#d4b483]" />
            <b className="mt-1 font-display text-xl text-[#d4b483]">{item.value}</b>
            <span className="mt-1 text-[11px] text-white/55">{item.label}</span>
          </Card>
        ))}
      </div>
    )
  }

  if (visual.type === "bars") {
    return (
      <div className={cn(base, "flex flex-col gap-3")}>
        {visual.items.map((item, i) => (
          <div key={item.label} className="manual-step-bar" style={{ animationDelay: `${i * 0.08}s` }}>
            <div className="mb-1 flex items-center justify-between text-xs text-white/80">
              <b className="font-medium">{item.label}</b>
              <b className="font-mono text-[#d4b483]">{item.value}</b>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
              <i className="block h-full rounded-full bg-[#d4b483]" style={{ width: item.width }} />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (visual.type === "ticket") {
    return (
      <div className={base}>
        <Card className="px-5 py-5">
          <p className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[#d4b483]">
            <CourseIcon name="join" />
            {visual.kicker}
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-white">{visual.title}</h3>
          <ul className="mt-3 space-y-1">
            {visual.items.map((item) => (
              <li key={item} className="text-sm text-white/70">
                — {item}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    )
  }

  if (visual.type === "chat") {
    return (
      <div className={cn(base, "flex flex-col gap-2")}>
        {visual.messages.map((msg, i) => (
          <Card
            key={`${msg.role}-${i}`}
            delay={i * 0.1}
            className={cn("flex max-w-[90%] items-start gap-2", msg.role === "bot" && "ml-auto border-[#d4b483]/25")}
          >
            <CourseIcon name={msg.role === "user" ? "users" : "spark"} className="mt-0.5 text-[#d4b483]" />
            <span className="font-mono text-xs leading-relaxed text-white/90">{msg.text}</span>
          </Card>
        ))}
      </div>
    )
  }

  if (visual.type === "practice") {
    return (
      <div className={cn(base, "flex flex-col gap-2")}>
        <Card className="flex items-center gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#d4b483]/15 text-[#d4b483]">
            <CourseIcon name="puzzle" />
          </span>
          <div>
            <p className="text-sm font-medium text-white">Peça {visual.piece}</p>
            <p className="text-xs text-white/50">Prática no projeto</p>
          </div>
        </Card>
        {visual.steps.map((step, i) => (
          <Card key={step} delay={(i + 1) * 0.08} className="flex items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#d4b483]/15 font-display text-sm text-[#d4b483]">
              {i + 1}
            </span>
            <p className="text-sm text-white/90">{step}</p>
          </Card>
        ))}
      </div>
    )
  }

  if (visual.type === "login") {
    return (
      <div className={base}>
        <Card className="mx-auto w-full max-w-[16rem] space-y-3 px-5 py-5">
          <p className="flex items-center gap-2 text-sm font-medium text-white">
            <CourseIcon name="lock" className="text-[#d4b483]" /> Organizador
          </p>
          <label className="block text-[11px] uppercase tracking-[0.12em] text-white/40">
            E-mail
            <input
              readOnly
              value="ana@email.com"
              className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-xs text-white/80 outline-none"
            />
          </label>
          <label className="block text-[11px] uppercase tracking-[0.12em] text-white/40">
            Senha
            <input
              readOnly
              type="password"
              value="••••••••"
              className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-xs text-white/80 outline-none"
            />
          </label>
          <div className="rounded-md bg-[#d4b483] px-3 py-1.5 text-center text-xs font-medium text-[#0f1c2e]">Entrar</div>
          <p className="text-center text-[11px] text-white/45">Esqueci a senha</p>
        </Card>
      </div>
    )
  }

  if (visual.type === "rls") {
    return (
      <div className={cn(base, "flex flex-col gap-3")}>
        <p className="flex items-center justify-center gap-2 text-xs text-[#d4b483]">
          <CourseIcon name="shield" /> {visual.policy}
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          <Card>
            <h3 className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[#d4b483]">
              <CourseIcon name="check" /> Passa
            </h3>
            <ul className="space-y-1">
              {visual.allowed.map((item) => (
                <li key={item} className="text-xs text-white/80">
                  {item}
                </li>
              ))}
            </ul>
          </Card>
          <Card>
            <h3 className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-white/55">
              <CourseIcon name="warning" /> Bloqueia
            </h3>
            <ul className="space-y-1">
              {visual.blocked.map((item) => (
                <li key={item} className="text-xs text-white/80">
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    )
  }

  if (visual.type === "cron") {
    return (
      <div className={base}>
        <Card className="flex flex-col items-center px-5 py-5 text-center">
          <div className="flex items-center gap-2 text-[#d4b483]">
            <CourseIcon name="clock" />
            <b className="font-display text-3xl">{visual.time}</b>
          </div>
          <p className="mt-2 text-sm font-medium text-white">{visual.title}</p>
          <ol className="mt-3 space-y-1 text-left text-xs text-white/70">
            {visual.steps.map((step, i) => (
              <li key={step}>
                {i + 1}. {step}
              </li>
            ))}
          </ol>
        </Card>
      </div>
    )
  }

  if (visual.type === "edge") {
    const nodes = [
      { title: visual.trigger, detail: "App", icon: "flag", gold: false },
      { title: visual.fn, detail: "Edge Function", icon: "zap", gold: true },
      { title: visual.result, detail: "Servidor", icon: "mail", gold: false },
    ]
    return (
      <div className={cn(base, "flex flex-wrap items-center justify-center gap-1.5")}>
        {nodes.map((node, i) => (
          <div key={node.title} className="flex items-center gap-1.5">
            <NodeCard node={node} icon={node.icon} gold={node.gold} delay={i * 0.1} />
            {i < nodes.length - 1 ? <span className="text-white/30">→</span> : null}
          </div>
        ))}
      </div>
    )
  }

  if (visual.type === "scene") {
    return (
      <div className={cn(base, "flex flex-col items-center gap-3")}>
        <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#d4b483]">
          <CourseIcon name={visual.icon ?? "spark"} /> {visual.headline}
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {visual.parts.map((part, i) => (
            <NodeCard key={part.title} node={part} icon={part.icon} delay={i * 0.08} />
          ))}
        </div>
        {visual.caption ? <p className="max-w-sm text-center text-xs text-white/45">{visual.caption}</p> : null}
      </div>
    )
  }

  if (visual.type === "comic") {
    return (
      <div className={cn(base, "flex flex-col items-center gap-3")}>
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {visual.panels.map((panel, i) => (
            <div key={panel.title} className="flex items-center gap-1.5">
              <Card delay={i * 0.1} className="flex w-[8.5rem] flex-col items-center px-3 py-3 text-center">
                <span className="font-display text-[10px] text-[#d4b483]">{i + 1}</span>
                <CourseIcon name={panel.icon} className="mt-1 text-[#d4b483]" />
                <strong className="mt-1.5 text-xs text-white">{panel.title}</strong>
                <small className="mt-1 text-[10px] leading-snug text-white/55">{panel.text}</small>
              </Card>
              {i < visual.panels.length - 1 ? <span className="text-white/30">→</span> : null}
            </div>
          ))}
        </div>
        {visual.caption ? <p className="max-w-sm text-center text-xs text-white/45">{visual.caption}</p> : null}
      </div>
    )
  }

  return null
}
