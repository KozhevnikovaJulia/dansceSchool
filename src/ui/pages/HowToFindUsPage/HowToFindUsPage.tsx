import React from "react"
import s from "./HowToFindUsPage.module.css"
import { Header } from "../../components/Header/Header"
import { Footer } from "../../components/Footer/Footer"

export const HowToFindUsPage = React.memo(() => {
  return (
    <div className={s.pageWrapper}>
      <Header />
      <div className={s.content}>
        <div className={s.contentTitle}>
          <div className={s.bigTitle}>Наш адрес:</div>
          <div className={s.title}>Большой Саввинский пер., 12, стр. 8</div>
          <div className={s.bigTitle}>Рассказываем, как нас найти:</div>
        </div>
        <div className={s.contentWrap}>
          <div className={s.contentItem}>
            <img className={s.icon} src="https://optim.tildacdn.com/tild3833-3433-4735-b835-356638613738/-/resize/140x/-/format/webp/1.png.webp" alt=""></img>
            <div className={s.title}>"СПОРТИВНАЯ"</div>
            <div className={s.bigText}>Выход 2.Улица 10-летия октября</div>
          </div>

          <div className={s.contentItem}>
            <img className={s.icon} src="https://optim.tildacdn.com/tild3833-3433-4735-b835-356638613738/-/resize/140x/-/format/webp/1.png.webp" alt=""></img>
            <div className={s.title}>"КИЕВСКАЯ"</div>
            <div className={s.bigText}>Любой выход на площадь Киевского вокзала</div>
          </div>

          <div className={s.contentItem}>
            <img className={s.icon} src="https://optim.tildacdn.com/tild6433-3135-4136-a366-633461373963/-/resize/140x/-/format/webp/2.png.webp" alt=""></img>
            <div className={s.title}>АВТОБУС</div>
            <div className={s.bigText}>220 от м. "Спортивная" 216 остановка «Саввинская набережная» Выход на остановке "Центр Хирургии"</div>
          </div>
          <div className={s.contentItem}>
            <img className={s.icon} src="https://optim.tildacdn.com/tild3634-6131-4631-a566-316239366638/-/resize/180x/-/format/webp/3.png.webp" alt=""></img>
            <div className={s.title}>ТАКСИ</div>
            <div className={s.bigText}>"Экипировочный центр Bosco" Большой Саввинский пер., 12, стр. 10А</div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
})
