import { Link } from 'react-router-dom'

export default function Home() {
  const users = ['Alex', 'Sarah', 'John']
  return (
    <div>
      <h1>Welcome to the Home Page</h1>
      <ul>
        {users.map(user => (
          <li key={user}>
            <Link to={`/user/${user}`}>{user}</Link>
          </li>
        ))}
      </ul>
      <p>
        <Link to="/contact?ref=homepage">Contact (from Homepage)</Link>
      </p>
      <p>
        <Link to="/contact?ref=footer">Contact (from Footer)</Link>
      </p>
    </div>
  )
}
