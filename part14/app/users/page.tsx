import Link from "next/link"
import { Suspense } from "react"
import { connection } from "next/server"
import { getUsers } from "../services/users"

const UserList = async () => {
  await connection()
  const users = await getUsers()

  return (
    <ul className="space-y-2">
      {users.map((user) => (
        <li key={user.id} className="border rounded p-3">
          <Link
            href={`/users/${user.username}`}
            className="text-blue-600 hover:underline font-medium"
          >
            {user.name}
          </Link>{" "}
          <span className="text-sm text-gray-600 dark:text-gray-400">
            ({user.username})
          </span>
        </li>
      ))}
    </ul>
  )
}

const UsersPage = () => {
  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Users</h2>
      <Suspense fallback={<p>Loading users...</p>}>
        <UserList />
      </Suspense>
    </div>
  )
}

export default UsersPage
