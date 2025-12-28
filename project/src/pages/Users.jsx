import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

function Users() {
  const [users, setUsers] = useState([])

  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then(res => res.json())
      .then(data => setUsers(data.users))
  }, [])

  return (
    <div>
      <h1>Друзья</h1>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            <Link to={`/users/${user.id}`}>
              {user.firstName} {user.lastName}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Users
