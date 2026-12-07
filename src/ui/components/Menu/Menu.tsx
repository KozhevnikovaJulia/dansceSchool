import React from "react"
import s from "./Menu.module.css"
import { IoMdClose } from "react-icons/io"
import { useAppStore } from "../../../store/app.store"
import { useNavigate } from "react-router-dom"

type PropsType = {
  setIsMenuOpen: (value: boolean) => void
}

export const Menu = React.memo(({ setIsMenuOpen }: PropsType) => {
  const { tabs, setTabs } = useAppStore()
  const navigate = useNavigate()

  const onClickCloseBar = () => {
    setIsMenuOpen(false)
  }

  const onClickTab = (name: string, link: string) => {
    const updateTabs = tabs.map(i => {
      const selectI = { ...i }
      selectI.isActive = !i.isActive

      const notSelectI = { ...i }
      notSelectI.isActive = false
      return i.tab === name ? selectI : notSelectI
    })
    setTabs(updateTabs)
    navigate(link)
  }

  const handleOverlayClick = () => {
    setIsMenuOpen(false)
  }

  const handleContentClick = (e: React.MouseEvent) => {
    e.stopPropagation()
  }

  return (
    <div className={s.menu} onClick={handleOverlayClick}>
      <div className={s.menuContent} onClick={handleContentClick}>
        <IoMdClose size={30} className={s.icon} onClick={onClickCloseBar} />

        <div className={s.tabs}>
          {tabs.map(i => {
            return (
              <span
                className={i.isActive ? `${s.tab} ${s.isActive}` : s.tab}
                onClick={() => {
                  onClickTab(i.tab, i.link)
                }}
              >
                {i.tab}
              </span>
            )
          })}
        </div>
      </div>
    </div>
  )
})
