import React, { useState } from "react"
import { Calendar, momentLocalizer, Views } from "react-big-calendar"
import s from "./SchedulePage.module.css"
import { Header } from "../../components/Header/Header"
import { Footer } from "../../components/Footer/Footer"
import "react-big-calendar/lib/css/react-big-calendar.css"
import type { View } from "react-big-calendar"
import moment from "moment"
moment.locale("ru")
require("moment/locale/ru")
const localizer = momentLocalizer(moment)

type Event = {
  id: string
  title: string
  start: Date
  end: Date
  resource?: string
  allDay?: boolean
  duration?: string
}

const getTodayDate = (hours: number, minutes: number): Date => {
  const date = new Date()
  date.setHours(hours, minutes, 0, 0)
  return date
}

const getDateForDay = (dayOffset: number, hours: number, minutes: number): Date => {
  const date = new Date()
  date.setDate(date.getDate() + dayOffset)
  date.setHours(hours, minutes, 0, 0)
  return date
}

const events: Array<Event> = [
  {
    id: "1",
    title: "Хип-хоп (Начинающие)",
    start: getTodayDate(10, 0), // Сегодня в 10:00
    end: getTodayDate(11, 30),
    duration: "90 мин",
    resource: "Зал 1",
  },
  {
    id: "2",
    title: "Современные танцы (Средний)",
    start: getTodayDate(12, 0), // Сегодня в 12:00
    end: getTodayDate(13, 30),
    duration: "90 мин",
    resource: "Зал 2",
  },
  {
    id: "3",
    title: "Брейк-данс (Все уровни)",
    start: getTodayDate(14, 0), // Сегодня в 14:00
    end: getTodayDate(15, 30), // Сегодня в 15:30
    duration: "90 мин",
    resource: "Зал 1",
  },
  {
    id: "4",
    title: "Кизомба (Начинающие)",
    start: getDateForDay(1, 18, 0), // Завтра в 18:00
    end: getDateForDay(1, 19, 30), // Завтра в 19:30
    duration: "90 мин",
    resource: "Зал 3",
  },
  {
    id: "5",
    title: "Джаз-фанк (Продвинутые)",
    start: getDateForDay(2, 10, 0), // Послезавтра в 10:00
    end: getDateForDay(2, 11, 30), // Послезавтра в 11:30
    duration: "90 мин",
    resource: "Зал 3",
  },
  {
    id: "6",
    title: "Танцевальный фитнес",
    start: getDateForDay(3, 10, 0), // Через 3 дня в 10:00
    end: getDateForDay(3, 11, 0), // Через 3 дня в 11:00
    duration: "90 мин",
    resource: "Зал 2",
  },
  {
    id: "7",
    title: "Хип-хоп (Продвинутые)",
    start: getDateForDay(1, 20, 0), // Завтра в 20:00
    end: getDateForDay(1, 21, 30), // Завтра в 21:30
    duration: "90 мин",
    resource: "Зал 1",
  },
]
export const SchedulePage = React.memo(() => {
  const [view, setView] = useState<View>(Views.WEEK)
  const [date, setDate] = useState(new Date())
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null)

  const components = {
    event: ({ event }: { event: Event }) => {
      const isSelected = selectedEventId === event.id
      return (
        <div
          className={`${s.customEvent} ${isSelected ? s.selected : ""}`}
          onClick={e => {
            e.stopPropagation()
            setSelectedEventId(event.id)
          }}
          style={{
            zIndex: isSelected ? 999 : 1,
            position: "relative",
          }}
        >
          {/* <div>
            {moment(event.start).format("HH:mm")} - {moment(event.end).format("HH:mm")}
          </div> */}
          <div>{event.duration}</div>
          <div>{event.title}</div>
          <div>{event.resource}</div>
        </div>
      )
    },
  }

  const messages = {
    date: "Дата",
    time: "Время",
    event: "Событие",
    allDay: "Весь день",
    week: "Неделя",
    work_week: "Рабочая неделя",
    day: "День",
    month: "Месяц",
    previous: "Назад",
    next: "Вперед",
    yesterday: "Вчера",
    tomorrow: "Завтра",
    today: "Сегодня",
    agenda: "Список",
    noEventsInRange: "В этом периоде нет занятий",
    showMore: (total: number) => `+ ещё ${total}`,
  }

  const handleSelectEvent = (event: Event) => {
    // alert(`Занятие: ${event.title}\n` + `Время: ${moment(event.start).format("HH:mm")} - ${moment(event.end).format("HH:mm")}\n` + `Дата: ${moment(event.start).format("DD MMMM YYYY")}\n`)
  }

  const handleSelectSlot = ({ start, end }: { start: Date; end: Date }) => {
    const startStr = moment(start).format("DD MMMM YYYY HH:mm")
    const endStr = moment(end).format("HH:mm")
    // alert(`Вы выбрали время: ${startStr} - ${endStr}`)
  }

  const eventPropGetter = (event: Event) => {
    const isSelected = selectedEventId === event.id
    return {
      style: {
        backgroundColor: "white",
        borderRadius: "5px",
        color: "#000",
        border: "2px solid rgba(0, 0, 0, 0.1)",
        padding: "2px 5px",
        fontWeight: "500",
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
        minHeight: "100px",
        transform: "scale(1.02)",
        transition: "all 0.3s ease",
        zIndex: isSelected ? 999 : 1,
      },
    }
  }

  const dayPropGetter = (date: Date) => {
    const day = moment(date).day()
    // Выходные дни
    if (day === 6 || day === 0) {
      return {
        style: {
          backgroundColor: "#fff5f5",
        },
      }
    }
    return {}
  }
  return (
    <div className={s.pageWrapper}>
      <Header />

      <div className={s.content}>
        <div className={s.contentTitle}>
          <div className={s.bigTitle}>Расписание занятий</div>
        </div>
        <div className={s.contentWrap}>
          <div className="schedule-container">
            <div className="calendar-wrapper">
              <Calendar
                localizer={localizer}
                events={events}
                startAccessor="start"
                endAccessor="end"
                view={view}
                onView={setView}
                date={date}
                onNavigate={setDate}
                onSelectEvent={handleSelectEvent}
                onSelectSlot={handleSelectSlot}
                selectable={true}
                eventPropGetter={eventPropGetter}
                dayPropGetter={dayPropGetter}
                components={components}
                views={[Views.DAY, Views.WEEK, Views.MONTH]}
                min={new Date(2026, 6, 22, 8, 0)}
                max={new Date(2026, 6, 22, 22, 0)}
                messages={messages}
                formats={{
                  dayFormat: "dddd, D MMMM",
                  timeGutterFormat: "HH:mm",
                  eventTimeRangeFormat: ({ start, end }) => {
                    return `${moment(start).format("HH:mm")} - ${moment(end).format("HH:mm")}`
                  },
                  dayHeaderFormat: "dddd, D MMMM YYYY",
                  dayRangeHeaderFormat: ({ start, end }) => {
                    return `${moment(start).format("D MMMM")} — ${moment(end).format("D MMMM YYYY")}`
                  },
                }}
                culture="ru"
              />
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
})
