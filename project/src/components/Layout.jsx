import { Outlet } from "react-router-dom"
import Tabs from "./Tabs/Tabs"

function Layout({ onLogout }) {
  return (
    <div>
      <header style={{ display: "flex", justifyContent: "space-between", padding: "10px", background: "#eee" }}>
        <Tabs />
        <button onClick={onLogout}>Выйти</button>
      </header>
      <main style={{ padding: "20px" }}>
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
