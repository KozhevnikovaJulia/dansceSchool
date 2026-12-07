import { create } from "zustand"
import { TabType } from "../types/types"

type AppStateType = {
  status: string
  error: string | null
  currentPathname: string
  tabs: Array<TabType>

  setStatus: (value: string) => void
  setError: (value: string | null) => void
  setCurrentPathname: (value: string) => void
  setTabs: (value: Array<TabType>) => void
}

export const useAppStore = create<AppStateType>(set => ({
  status: "success",
  error: null,
  currentPathname: "/",
  tabs: [
    { link: "/", tab: "УСЛУГИ И ЦЕНЫ", isActive: false },
    { link: "/subscription", tab: "АБОНЕМЕНТЫ", isActive: false },
    { link: "/adult", tab: "ДЛЯ ВЗРОСЛЫХ", isActive: false },
    { link: "/", tab: "ХОРЕОГРАФЫ", isActive: false },
    { link: "/", tab: "СТИЛИ", isActive: false },
    { link: "/schedule", tab: "РАСПИСАНИЕ", isActive: false },
    { link: "/kids", tab: "Дети", isActive: false },
    { link: "/", tab: "Концерт", isActive: false },
    { link: "/contacts", tab: "Контакты", isActive: false },
    { link: "/howToFindUs", tab: "Как найти", isActive: false },
  ],
  setStatus(value: string) {
    set({ status: value })
  },
  setError(value: string | null) {
    set({ error: value })
  },
  setCurrentPathname(value: string) {
    set({ currentPathname: value })
  },
  setTabs(value: Array<TabType>) {
    set({ tabs: value })
  },
}))
