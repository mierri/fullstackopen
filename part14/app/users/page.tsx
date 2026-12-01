import Link from "next/link"
import { Suspense } from "react"
import { connection } from "next/server"
import { getUsers } from "../services/users"

const UserList = async () => {
  await connection()
  const users = await getUsers()

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          <Link href={`/users/${user.username}`}>{user.name}</Link> (
          {user.username})
        </li>
      ))}
    </ul>
  )
}

const UsersPage = () => {
  return (
    <div>
      <h2>Users</h2>
      <Suspense fallback={<p>Loading users...</p>}>
        <UserList />
      </Suspense>
    </div>
  )
}

export default UsersPage
