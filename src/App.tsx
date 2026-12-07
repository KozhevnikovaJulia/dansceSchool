import React, { useEffect, useState } from "react"
import "./App.css"
import { MainPage } from "./ui/pages/MainPage/MainPage"
import { Navigate, Route, Routes } from "react-router-dom"
import { ContactsPage } from "./ui/pages/ContactsPage/ContactsPage"
import { AdultPage } from "./ui/pages/AdultPage/AdultPage"
import { KidsPage } from "./ui/pages/KidsPage/KidsPage"
import { SchedulePage } from "./ui/pages/SchedulePage/SchedulePage"
import { SubscriptionPage } from "./ui/pages/SubscriptionPage/SubscriptionPage"
import { HowToFindUsPage } from "./ui/pages/HowToFindUsPage/HowToFindUsPage"
import { ChoreographersPage } from "./ui/pages/ChoreographersPage/ChoreographersPage"
import { StylesPage } from "./ui/pages/StylesPage/StylesPage"

export const App = React.memo(() => {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/contacts" element={<ContactsPage />} />
        <Route path="/adult" element={<AdultPage />} />
        <Route path="/kids" element={<KidsPage />} />
        <Route path="/schedule" element={<SchedulePage />} />
        <Route path="/subscription" element={<SubscriptionPage />} />
        <Route path="/howToFindUs" element={<HowToFindUsPage />} />
        <Route path="/styles" element={<StylesPage />} />
        <Route path="/choreographers" element={<ChoreographersPage />} />
        <Route path={"*"} element={<Navigate replace to="/" />} />
      </Routes>
    </div>
  )
})
