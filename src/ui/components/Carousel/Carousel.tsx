import { useState } from "react"
import s from "./Carousel.module.css"
import ReactSimplyCarousel from "react-simply-carousel"
import { FiChevronRight } from "react-icons/fi"
import { FiChevronLeft } from "react-icons/fi"

type PropsType = {
  data: Array<any>
}

export const Carousel = ({ data }: PropsType) => {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0)

  return (
    <div style={{ position: "relative" }}>
      <ReactSimplyCarousel
        activeSlideIndex={activeSlideIndex}
        onRequestChange={setActiveSlideIndex}
        itemsToShow={1}
        itemsToScroll={1}
        forwardBtnProps={{
          style: {
            backgroundColor: "inherit",
            border: "none",
            color: "white",
            cursor: "pointer",
            position: "absolute",
            right: "50px",
            top: "40%",
            zIndex: 1000,
          },
          children: (
            <div className={s.iconWrap}>
              <FiChevronRight size={50} className={s.icon} />
            </div>
          ),
        }}
        backwardBtnProps={{
          style: {
            backgroundColor: "inherit",
            border: "none",
            color: "white",
            cursor: "pointer",
            position: "absolute",
            left: "50px",
            top: "40%",
            zIndex: 1000,
          },
          children: (
            <div className={s.iconWrap}>
              <FiChevronLeft size={50} className={s.icon} />
            </div>
          ),
        }}
        responsiveProps={[
          {
            itemsToShow: 1,
            itemsToScroll: 1,
            minWidth: 768,
          },
        ]}
        speed={200}
        easing="linear"
      >
        {data.map(i => {
          return <img className={s.bigImg} src={i.src} alt=""></img>
        })}
      </ReactSimplyCarousel>
    </div>
  )
}
