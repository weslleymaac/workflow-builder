import module2Raw from "@/lib/manual-data/module-2.json"
import module3Raw from "@/lib/manual-data/module-3.json"
import type { CourseVisual } from "@/lib/course-visuals"
import {
  MANUAL_LESSONS,
  type ManualAccent,
  type ManualLesson,
  type ManualSlide,
} from "@/lib/manual-lessons"

const ACCENTS: ManualAccent[] = ["cyan", "violet", "amber", "emerald", "sky", "rose"]

type RawPoint = string | { icon?: string; text: string }

type RawSlide = {
  title: string
  kicker?: string
  icon?: string
  lead?: string
  points?: RawPoint[]
  snippet?: string
  practice?: string
  visual?: CourseVisual
}

type RawLesson = {
  number: number
  theme: string
  piece?: string
  slides: RawSlide[]
}

type RawCourse = {
  module: string
  title: string
  subtitle: string
  duration?: string
  catalogLead?: string
  catalogMark?: string
  catalogMarkSub?: string
  lessons: RawLesson[]
}

export interface ManualModule {
  id: string
  number: number
  title: string
  shortTitle: string
  subtitle: string
  catalogLead?: string
  catalogMark: string
  catalogMarkSub: string
  lessons: ManualLesson[]
}

function pointText(point: RawPoint): string {
  return typeof point === "string" ? point : point.text
}

function toLessons(moduleId: string, raw: RawCourse): ManualLesson[] {
  return raw.lessons.map((lesson, lessonIndex) => {
    const slides: ManualSlide[] = lesson.slides.map((slide, slideIndex) => ({
      id: `${moduleId}-l${String(lesson.number).padStart(2, "0")}-s${slideIndex + 1}`,
      title: slide.title,
      subtitle: slide.lead ?? "",
      points: (slide.points ?? []).map(pointText),
      visual: slide.visual ?? { type: "stack", items: [] },
      snippet: slide.snippet,
      kicker: slide.kicker,
      practice: slide.practice,
    }))
    return {
      id: `${moduleId}-l${String(lesson.number).padStart(2, "0")}`,
      moduleId,
      number: lesson.number,
      title: lesson.theme,
      summary: lesson.piece ? `${lesson.piece}. ${slides[0]?.subtitle ?? ""}`.trim() : (slides[0]?.subtitle ?? ""),
      learnGoals: lesson.piece ? [lesson.piece] : [],
      accent: ACCENTS[lessonIndex % ACCENTS.length],
      slides,
      exercises: [],
    }
  })
}

const module2 = module2Raw as RawCourse
const module3 = module3Raw as RawCourse

const module1Lessons: ManualLesson[] = MANUAL_LESSONS.map((lesson) => ({
  ...lesson,
  moduleId: "m1",
}))

export const MANUAL_MODULES: ManualModule[] = [
  {
    id: "m1",
    number: 1,
    title: "Módulo 1 · Manual de lógica",
    shortTitle: "Manual de lógica",
    subtitle: "{name}, seis aulas para pensar como um programa",
    catalogLead:
      "Conceitos, exemplos em pseudocódigo e exercícios de checagem. Escolha um módulo na barra ao lado ou comece pela primeira aula.",
    catalogMark: "LF",
    catalogMarkSub: "Logic Flow",
    lessons: module1Lessons,
  },
  {
    id: "m2",
    number: 2,
    title: "Módulo 2 · Banco de dados",
    shortTitle: "Banco de dados",
    subtitle: module2.subtitle,
    catalogLead: module2.subtitle,
    catalogMark: "M2",
    catalogMarkSub: "Módulo 2",
    lessons: toLessons("m2", module2),
  },
  {
    id: "m3",
    number: 3,
    title: "Módulo 3 · Segurança e evolução",
    shortTitle: "Segurança e evolução",
    subtitle: module3.subtitle,
    catalogLead: module3.catalogLead ?? module3.subtitle,
    catalogMark: "M3",
    catalogMarkSub: "Módulo 3",
    lessons: toLessons("m3", module3),
  },
]

export const DEFAULT_MODULE_ID = "m1"

export function getManualModule(moduleId?: string | null): ManualModule {
  return MANUAL_MODULES.find((item) => item.id === moduleId) ?? MANUAL_MODULES[0]
}

export function getModuleForLesson(lesson: ManualLesson | null | undefined): ManualModule {
  return getManualModule(lesson?.moduleId)
}

export function findLesson(moduleId: string, lessonId: string): ManualLesson | undefined {
  return getManualModule(moduleId).lessons.find((item) => item.id === lessonId)
}
