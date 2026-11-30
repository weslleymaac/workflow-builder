export type CourseTableData = {
  columns: string[]
  rows: string[][]
}

export type CourseLabeledNode = {
  title: string
  detail?: string
  icon?: string
}

export type CourseVisual =
  | {
      type: "project"
      people: CourseTableData
      activities: CourseTableData
      categories: string[]
      statuses: string[]
    }
  | {
      type: "stack"
      items: { icon?: string; title: string; detail?: string }[]
    }
  | {
      type: "compare"
      left: { icon?: string; title: string; items: string[] }
      right: { icon?: string; title: string; items: string[] }
    }
  | {
      type: "table"
      name: string
      columns: string[]
      rows: string[][]
      key?: string
      highlightRows?: number[]
      dimOthers?: boolean
    }
  | {
      type: "types"
      items: { name: string; sample: string; hint: string }[]
    }
  | {
      type: "flow"
      items: string[]
    }
  | {
      type: "rel"
      left: CourseLabeledNode[]
      right: CourseLabeledNode[]
      label?: string
    }
  | {
      type: "rel-1"
      left: CourseLabeledNode
      right: CourseLabeledNode
    }
  | {
      type: "rel-n"
      parent: CourseLabeledNode
      children: CourseLabeledNode[]
    }
  | {
      type: "rel-nn"
      left: CourseLabeledNode[]
      right: CourseLabeledNode[]
    }
  | {
      type: "model"
      rows: CourseLabeledNode[][]
    }
  | {
      type: "kpis"
      items: { value: string; label: string; icon?: string }[]
    }
  | {
      type: "bars"
      items: { label: string; value: string; width: string }[]
    }
  | {
      type: "ticket"
      kicker: string
      title: string
      items: string[]
    }
  | {
      type: "chat"
      messages: { role: "user" | "bot" | string; text: string }[]
    }
  | {
      type: "practice"
      piece: string
      steps: string[]
    }
  | { type: "login" }
  | {
      type: "rls"
      policy: string
      allowed: string[]
      blocked: string[]
    }
  | {
      type: "cron"
      time: string
      title: string
      steps: string[]
    }
  | {
      type: "edge"
      trigger: string
      fn: string
      result: string
    }
  | {
      type: "scene"
      icon?: string
      headline: string
      parts: { icon?: string; title: string; detail?: string }[]
      caption?: string
    }
  | {
      type: "comic"
      panels: { icon?: string; title: string; text: string }[]
      caption?: string
    }

export function isCourseVisual(visual: unknown): visual is CourseVisual {
  return Boolean(visual && typeof visual === "object" && "type" in (visual as object))
}
