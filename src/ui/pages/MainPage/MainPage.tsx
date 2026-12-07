import React from "react"
import s from "./MainPage.module.css"
import { Header } from "../../components/Header/Header"
import { ImgButton } from "../../components/common/ImgButton/ImgButton"
import { Footer } from "../../components/Footer/Footer"
import { Carousel } from "../../components/Carousel/Carousel"

export const MainPage = React.memo(() => {
  const dataMainCarusel = [
    { path: "", src: "https://optim.tildacdn.com/tild3439-6633-4830-a361-363935663034/-/format/webp/main_msk_1920x680.jpg" },
    { path: "", src: "https://optim.tildacdn.com/tild3964-6164-4938-a339-313039356131/-/format/webp/01.jpg" },
    { path: "", src: "https://static.tildacdn.com/tild3465-3862-4562-b562-393466373334/IMG_2956_1.jpg" },
    { path: "", src: "https://static.tildacdn.com/tild6266-3738-4564-a264-366536386331/1920680_2.jpg" },
  ]

  return (
    <div className={s.pageWrapper}>
      <Header />

      <div className={s.sliderWrap}>
        <Carousel data={dataMainCarusel} />
      </div>

      <div className={`${s.block} `}>
        <img className={s.bigImg} src="https://static.tildacdn.com/tild3132-3862-4730-b062-343333336634/noroot.png" alt=""></img>
        <div className={s.textImg}>
          <div className={s.textBtn}>ПЕРВОЕ ЗАНЯТИЕ — В ПОДАРОК</div>
          <div className={s.title}>ВЫ ТАНЦУЕТЕ. ИЛИ ВСЁ ЕЩЕ ДУМАЕТЕ?</div>
          <div className={s.bigText}>В PROТАНЦЫ занимаются те, кто уже выбрал себя. </div>
          <div className={s.bigText}>Стань частью танцевального движения страны.</div>
        </div>
      </div>
      <div className={`${s.block} ${s.adalt}`}>
        <div className={s.bigTitle}>ДЛЯ ВЗРОСЛЫХ</div>
        <div className={s.contentBlock}>
          <div className={s.contentItem}>
            <img className={s.icon} src="https://optim.tildacdn.com/tild6666-3962-4664-b964-343935386266/-/resize/220x/-/format/webp/2_12.png.webp" alt=""></img>
            <div className={s.title}>«Я уже танцевал»</div>
            <div className={s.bigText}>Приходи на любое занятие из открытого расписания. Выбирай стиль, уровень, педагога и вливайся в процесс.</div>
          </div>

          <div className={s.contentItem}>
            <img className={s.icon} src="https://optim.tildacdn.com/tild6261-3439-4537-b765-643334366638/-/resize/200x/-/format/webp/2_11.png.webp" alt=""></img>
            <div className={s.title}>«Все с нуля»</div>
            <div className={s.bigText}>Тебе подойдет поток «ХочуТанцевать» — система для тех, кто всегда мечтал, но боялся сделать первый шаг.</div>
          </div>
        </div>
        <ImgButton isDisabled={false} onClick={() => {}}>
          <div className={s.btn}>Записаться на пробное</div>
        </ImgButton>
      </div>
      <div className={`${s.block} ${s.kids}`}>
        <div className={`${s.bigTitle} ${s.baground}`}>ДЛЯ ДЕТЕЙ</div>
        <div className={s.contentBlock}>
          <div className={s.contentItem}>
            <img className={s.icon} src="https://optim.tildacdn.com/tild6166-3366-4464-b963-613031373836/-/resize/130x/-/format/webp/photo.png.webp" alt=""></img>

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

      <div className={`${s.block} ${s.benefits}`}>
        <div className={`${s.bigTitle} ${s.baground}`}>ПОЧЕМУ ТЫСЯЧИ </div>
        <div className={`${s.bigTitle} ${s.baground}`}>
          ДЛЯ ВЫБИРАЮТ <span className={s.nonPprimary}>PROТАНЦЫ</span>?
        </div>

        <div className={s.contentBlock}>
          <div className={s.contentItem}>
            <img className={s.iconSmall} src="https://optim.tildacdn.com/tild3136-3636-4333-b238-333638316333/-/resize/140x/-/format/webp/2_13.png.webp" alt=""></img>
            <div className={`${s.title} ${s.baground}`}>Идейный вдохновитель — Мигель</div>
            <div className={s.bigText}>Лицо танцевального движения страны. Его имя — синоним качества.</div>
          </div>

          <div className={s.contentItem}>
            <img className={s.iconSmall} src="https://optim.tildacdn.com/tild3136-3636-4333-b238-333638316333/-/resize/140x/-/format/webp/2_13.png.webp" alt=""></img>
            <div className={`${s.title} ${s.baground}`}>От создателей шоу «ТАНЦЫ»</div>
            <div className={s.bigText}>Мы создали проект, который смотрела вся страна. Теперь мы создаем лучшее танцевальное пространство для вас.</div>
          </div>

          <div className={s.contentItem}>
            <img className={s.iconSmall} src="https://optim.tildacdn.com/tild3136-3636-4333-b238-333638316333/-/resize/140x/-/format/webp/2_13.png.webp" alt=""></img>
            <div className={`${s.title} ${s.baground}`}>Звездная команда</div>
            <div className={s.bigText}>Наши педагоги — победители всероссийских чемпионатов и баттлов, хореографы звезд, участники TV-проектов.</div>
          </div>

          <div className={s.contentItem}>
            <img className={s.iconSmall} src="https://optim.tildacdn.com/tild3136-3636-4333-b238-333638316333/-/resize/140x/-/format/webp/2_13.png.webp" alt=""></img>
            <div className={`${s.title} ${s.baground}`}>Идейный вдохновитель — Мигель</div>
            <div className={s.bigText}>Лицо танцевального движения страны. Его имя — синоним качества.</div>
          </div>

          <div className={s.contentItem}>
            <img className={s.iconSmall} src="https://optim.tildacdn.com/tild3136-3636-4333-b238-333638316333/-/resize/140x/-/format/webp/2_13.png.webp" alt=""></img>
            <div className={`${s.title} ${s.baground}`}>От создателей шоу «ТАНЦЫ»</div>
            <div className={s.bigText}>Мы создали проект, который смотрела вся страна. Теперь мы создаем лучшее танцевальное пространство для вас.</div>
          </div>

          <div className={s.contentItem}>
            <img className={s.iconSmall} src="https://optim.tildacdn.com/tild3136-3636-4333-b238-333638316333/-/resize/140x/-/format/webp/2_13.png.webp" alt=""></img>
            <div className={`${s.title} ${s.baground}`}>Звездная команда</div>
            <div className={s.bigText}>Наши педагоги — победители всероссийских чемпионатов и баттлов, хореографы звезд, участники TV-проектов.</div>
          </div>
        </div>

        <div className={`${s.title} ${s.baground}`}>НАШ АДРЕС:</div>
        <div className={s.bigText}>Большой Саввинский пер., 12, стр. 8</div>
        <ImgButton isDisabled={false} onClick={() => {}}>
          <div className={s.btn}>Как наc найти</div>
        </ImgButton>
      </div>
      <Footer />
    </div>
  )
})
