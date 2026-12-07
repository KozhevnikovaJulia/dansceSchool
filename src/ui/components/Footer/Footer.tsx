import React, { useEffect, useState } from "react"
import s from "./Footer.module.css"
import { FaYoutube } from "react-icons/fa"
import { FaVk } from "react-icons/fa"
import { FaTelegramPlane } from "react-icons/fa"
import { SocialNets } from "../common/SocialNets/SocialNets"

export const Footer = React.memo(() => {
  return (
    <div className={s.footer}>
      {/* <div className={s.footerContent}> */}
      <div className={s.linksBlock}>
        <div className={s.titleLink}>О нас</div>
        <div className={s.link}>Оферта</div>
        <div className={s.link}>Условия покупки и возврата</div>
        <div className={s.link}>Правила посещения</div>
        <div className={s.link}>Контакты</div>
      </div>

      <div className={s.logo}>PROТАНЦЫ </div>
      <SocialNets />
    </div>
  )
})
