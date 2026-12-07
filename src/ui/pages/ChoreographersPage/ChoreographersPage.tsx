import React from "react"
import s from "./ChoreographersPage.module.css"
import { Header } from "../../components/Header/Header"
import { Footer } from "../../components/Footer/Footer"
import { ImgButton } from "../../components/common/ImgButton/ImgButton"
import { useNavigate } from "react-router-dom"

export const ChoreographersPage = React.memo(() => {
  const navigate = useNavigate()
  const onClickSchedule = () => {
    navigate("/schedule")
  }

  return (
    <div className={s.pageWrapper}>
      <Header />
      Хареографы
      <Footer />
    </div>
  )
})
