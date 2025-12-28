import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

function UserPages() {
  const { id } = useParams()
  const [user, setUser] = useState(null)

  useEffect(() => {
    fetch(`https://dummyjson.com/users/${id}`)
      .then(res => res.json())
      .then(data => setUser(data))
  }, [id])

  if (!user) return <p>Загрузка...</p>

  return (
    <div>
      <h1>{user.firstName} {user.lastName}</h1>
      <p>Возраст: {user.age}</p>
      <p>Email: {user.email}</p>
      <p>Город: {user.address.city}</p>
      <p>Компания: {user.company.name}</p>
    </div>
  )
}

export default UserPages
