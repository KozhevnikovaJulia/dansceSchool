import React from "react"
import s from "./AdultPage.module.css"
import { Header } from "../../components/Header/Header"
import { Footer } from "../../components/Footer/Footer"
import { ImgButton } from "../../components/common/ImgButton/ImgButton"
import { useNavigate } from "react-router-dom"

export const AdultPage = React.memo(() => {
  const navigate = useNavigate()
  const onClickSchedule = () => {
    navigate("/schedule")
  }

  return (
    <div className={s.pageWrapper}>
      <Header />
      <div className={`${s.block} ${s.adult}`}>
        <div className={`${s.bigTitle} ${s.primary}`}> ТАНЦЫ ДЛЯ ВЗРОСЛЫХ</div>

        <div className={`${s.bigTitle} ${s.baground}`}>Попробуй себя в танцах!</div>
        <div className={`${s.bigTitle} ${s.baground}`}>Приходи на бесплатное первое занятие!</div>

        <div className={s.btnBlock}>
          <ImgButton isDisabled={false} onClick={() => {}}>
            <div className={`${s.btn} ${s.bgPrimary}`}>Записаться</div>
          </ImgButton>
          <ImgButton isDisabled={false} onClick={onClickSchedule}>
            <div className={`${s.btn} ${s.bgBaground}`}>Расписание</div>
          </ImgButton>
        </div>
      </div>

      <div className={s.block}>
        <div className={`${s.bigTitle} ${s.baground}`}>ЗАНЯТИЯ ДЛЯ ВЗРОСЛЫХ</div>
        <div className={s.contentBlock}>
          <div className={s.contentItem}>
            <img className={s.icon} src="https://static.tildacdn.com/tild3638-6534-4730-b238-323966383335/01_card.jpg" alt=""></img>

            {/* <div class="t786__bgimg t-bgimg js-product-img loaded" data-original="" data-lazy-rule="comm:resize,round:100" style='background-image: url("https://optim.tildacdn.com/tild3638-6534-4730-b238-323966383335/-/resize/800x800/-/format/webp/01_card.jpg.webp&quot);' bgimgfield="li_gallery__1497456130776:::0"></div> */}

            <div className={s.bigText}>Идет набор на следующий танцевальный сезон – старт сентябрь 2026</div>
          </div>

          <div className={s.contentItem}>
            <img className={s.icon} src="https://optim.tildacdn.com/tild6166-3366-4464-b963-613031373836/-/resize/130x/-/format/webp/photo.png.webp" alt=""></img>
            <div className={s.bigText}>Яркий финал года: отчетное мероприятие в Центре</div>
          </div>

          <div className={s.contentItem}>
            <img className={s.icon} src="https://optim.tildacdn.com/tild6166-3366-4464-b963-613031373836/-/resize/130x/-/format/webp/photo.png.webp" alt=""></img>
            <div className={s.bigText}>Дружба, ритм, дисциплина и супер-эмоции.</div>
          </div>
        </div>
        <ImgButton isDisabled={false} onClick={() => {}}>
          <div className={s.btn}>Подробнее</div>
        </ImgButton>
      </div>
      <Footer />
    </div>
  )
})
