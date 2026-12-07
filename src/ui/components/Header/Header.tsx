import React, { useState } from "react"
import s from "./Header.module.css"
import { GrMenu } from "react-icons/gr"
import { ImgButton } from "../common/ImgButton/ImgButton"
import { useAppStore } from "../../../store/app.store"
import { Menu } from "../Menu/Menu"
import { useNavigate } from "react-router-dom"

export const Header = React.memo(() => {
  const { tabs, setTabs } = useAppStore()
  const navigate = useNavigate()

  const [isMenuOpen, setIsMenuOpen] = useState(false)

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
  const onClickBurger = () => {
    setIsMenuOpen(true)
  }

  return (
    <>
      <div className={s.bar}>
        <div className={s.barContent}>
          <div className={s.logo}>PROТАНЦЫ </div>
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
          <div className={s.logo}>8-985-359-08-06 </div>
        </div>
      </div>

      <div className={s.burger}>
        <ImgButton isDisabled={false} onClick={onClickBurger}>
          <GrMenu size={30} className={s.icon} />
        </ImgButton>
        {isMenuOpen && <Menu setIsMenuOpen={setIsMenuOpen} />}
      </div>
    </>
  )
})
