import { useSearchParams } from 'react-router-dom'

export default function About() {
  const [searchParams] = useSearchParams()
  const topic = searchParams.get('topic')

  return (
    <div>
      <h1>About This Project</h1>
      <p>This is a demo project for learning React Router v6.</p>
      {topic && <p>Currently viewing topic: <strong>{topic}</strong></p>}
    </div>
  )
}
