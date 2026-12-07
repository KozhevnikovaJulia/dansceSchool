import React from "react"
import s from "./SubscriptionPage.module.css"
import { Header } from "../../components/Header/Header"
import { Footer } from "../../components/Footer/Footer"
import { ImgButton } from "../../components/common/ImgButton/ImgButton"

export const SubscriptionPage = React.memo(() => {
  return (
    <div className={s.pageWrapper}>
      <Header />

      <div className={s.content}>
        <div className={s.contentTitle}>
          <div className={s.bigTitle}>Абонементы</div>
        </div>
        <div className={s.contentWrap}>
          <div className={s.contentItem}>
            <div className={s.contentItemImg}>
              <div className={`${s.title} ${s.blueBack}`}>1 МЕСЯЦ</div>
              <div className={s.darkBack}>12:00-18:00</div>
              <div className={`${s.title} ${s.downText}`}>ДНЕВНОЙ АБОНЕМЕНТ</div>
            </div>

            <div className={`${s.bigText} ${s.standartText}`}>Дневной абонемент</div>
            <div className={s.standartText}>Пн, ср, пт с 12:00 до 18:00</div>
            <div className={s.standartText}>Безлимитное посещение дневных танцевальных занятий по расписанию центра в течение 1 месяца (пн, ср, пт с 12:00 до 18:00)</div>
            <div className={s.bigText} style={{ alignSelf: "center" }}>
              7 500 P.
            </div>

            <ImgButton isDisabled={false} onClick={() => {}}>
              <div className={s.btn}>Купить</div>
            </ImgButton>
          </div>
          <div className={s.contentItem}>
            <div className={s.contentItemImg}>
              <div className={`${s.title} ${s.blueBack}`}>2 МЕСЯЦА</div>
              <div className={`${s.title} ${s.downText}`}>БЕЗЛИМИТНЫЙ ЛЕТНИЙ АБОНЕМЕНТ</div>
            </div>
            <div className={`${s.bigText} ${s.standartText}`}>Безлимитный летний абонемент на 2 месяца</div>
            <div className={s.standartText}>Безлимитное посещение танцевальных занятий по расписанию центра в течение 2 месяцев</div> <div className={s.standartText}>Неделя заморозки</div>
            <div className={s.bigText} style={{ alignSelf: "center" }}>
              22 000 P.
            </div>
            <ImgButton isDisabled={false} onClick={() => {}}>
              <div className={s.btn}>Купить</div>
            </ImgButton>
          </div>
          <div className={s.contentItem}>
            <div className={s.contentItemImg}>
              <div className={`${s.title} ${s.blueBack}`}>3 МЕСЯЦА</div>
              <div className={s.darkBack}>Будние дни 12:00-18:00</div>
              <div className={`${s.title} ${s.downText}`}>ДНЕВНОЙ АБОНЕМЕНТ</div>
            </div>

            <div className={`${s.bigText} ${s.standartText}`}>Дневной абонемент на 3 месяца</div>
            <div className={s.standartText}>Занятия в будние дни с 12:00 до 18:00</div>

            <div className={s.standartText}>Безлимитное посещение дневных танцевальных занятий по расписанию центра в течение 3 месяцев (будние дни с 12:00 до 18:00)</div>
            <div className={s.standartText}>Срок активации карты - 30 дней</div>
            <div className={s.bigText} style={{ alignSelf: "center" }}>
              19 000 P.
            </div>

            <ImgButton isDisabled={false} onClick={() => {}}>
              <div className={s.btn}>Купить</div>
            </ImgButton>
          </div>
          <div className={s.contentItem}>
            <div className={s.contentItemImg}>
              <div className={`${s.title} ${s.blueBack}`}>3 МЕСЯЦА</div>
              <div className={`${s.title} ${s.downText}`}>БЕЗЛИМИТНЫЙ АБОНЕМЕНТ</div>
            </div>

            <div className={`${s.bigText} ${s.standartText}`}>Безлимитный абонемент на 3 месяца</div>
            <div className={s.standartText}>Безлимитное посещение танцевальных занятий по расписанию центра в течение 3 месяцев</div>
            <div className={s.standartText}>Срок активации карты - 30 дней</div>
            <div className={s.bigText} style={{ alignSelf: "center" }}>
              26 500 P.
            </div>

            <ImgButton isDisabled={false} onClick={() => {}}>
              <div className={s.btn}>Купить</div>
            </ImgButton>
          </div>
          <div className={s.contentItem}>
            <div className={s.contentItemImg}>
              <div className={`${s.title} ${s.blueBack}`}>6 МЕСЯЦЕВ</div>
              <div className={`${s.title} ${s.downText}`}>БЕЗЛИМИТНЫЙ АБОНЕМЕНТ</div>
            </div>

            <div className={`${s.bigText} ${s.standartText}`}>Безлимитный абонемент на 6 месяцев</div>
            <div className={s.standartText}>Безлимитное посещение танцевальных занятий по расписанию центра в течение 6 месяцев</div>
            <div className={s.standartText}>Включена заморозка абонемента на 30 дней</div>
            <div className={s.standartText}>Срок активации карты - 30 дней</div>
            <div className={s.bigText} style={{ alignSelf: "center" }}>
              45 500 P.
            </div>

            <ImgButton isDisabled={false} onClick={() => {}}>
              <div className={s.btn}>Купить</div>
            </ImgButton>
          </div>
          <div className={s.contentItem}>
            <div className={s.contentItemImg}>
              <div className={`${s.title} ${s.blueBack}`}>9 МЕСЯЦЕВ</div>
              <div className={`${s.title} ${s.downText}`}>БЕЗЛИМИТНЫЙ АБОНЕМЕНТ</div>
            </div>

            <div className={`${s.bigText} ${s.standartText}`}>Безлимитный абонемент на 9 месяцев</div>
            <div className={s.standartText}>Безлимитное посещение танцевальных занятий по расписанию центра в течение 9 месяцев</div>
            <div className={s.standartText}>Включена заморозка абонемента на 30 дней</div>
            <div className={s.standartText}>Срок активации карты - 30 дней</div>
            <div className={s.bigText} style={{ alignSelf: "center" }}>
              57 200 P.
            </div>

            <ImgButton isDisabled={false} onClick={() => {}}>
              <div className={s.btn}>Купить</div>
            </ImgButton>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
})
