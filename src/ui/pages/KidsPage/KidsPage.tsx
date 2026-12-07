import React from "react"
import s from "./KidsPage.module.css"
import { Header } from "../../components/Header/Header"
import { Footer } from "../../components/Footer/Footer"
import { ImgButton } from "../../components/common/ImgButton/ImgButton"

export const KidsPage = React.memo(() => {
  return (
    <div className={s.pageWrapper}>
      <Header />

      <div className={`${s.block} `}>
        <img className={s.bigImg} src="https://static.tildacdn.com/tild3361-3531-4234-b735-376664346535/ODNARdiAub1XnOHveYC7.jpg" alt=""></img>
        <div className={s.textImg}>
          <div className={s.textBtn}>ДЕТСКОЕ ОТДЕЛЕНИЕ </div>
          <div className={s.textBtn}>PROТАНЦЫ KIDS</div>
          <div className={s.title}>Набор в детские группы PROТАНЦЫ </div>
          <div className={s.title}> на сезон 2026/27</div>
          <ImgButton isDisabled={false} onClick={() => {}}>
            <div className={s.btn}>Записаться</div>
          </ImgButton>
        </div>
      </div>

      <Footer />
    </div>
  )
})
