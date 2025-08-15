import { useSearchParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function Contact() {
  const [searchParams] = useSearchParams()
  const ref = searchParams.get('ref')
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Message sent by ${name}: ${message}`)
  }

  return (
    <div>
      <h1>Contact Us</h1>
      {ref && <p>Referred from: {ref}</p>}
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <textarea placeholder="Message" value={message} onChange={(e) => setMessage(e.target.value)} required></textarea>
        <button type="submit">Send</button>
      </form>
      <button onClick={() => navigate('/')}>Go Home</button>
    </div>
  )
}
