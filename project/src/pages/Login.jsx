import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Login({ onLogin }) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    if (username === "user" && password === "123") {
      onLogin()
      navigate("/feed")
    } else {
      setError("Неверное имя пользователя или пароль")
    }
  }

  return (
    <div style={{ padding: "20px", maxWidth: "300px", margin: "50px auto" }}>
      <h1>Вход</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Имя пользователя:</label>
          <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />
        </div>
        <div style={{ marginTop: "10px" }}>
          <label>Пароль:</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button type="submit" style={{ marginTop: "15px" }}>Войти</button>
      </form>
    </div>
  )
}

export default Login
