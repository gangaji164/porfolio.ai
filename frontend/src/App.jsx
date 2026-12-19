import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import Chatbot from './components/Chatbot'
import { wakeBackend } from './services/chatApi'

export default function App() {
  useEffect(() => { wakeBackend() }, []) // wakes a sleeping free-tier backend
  return (
    <>
      <Navbar /><main><Hero /><About /><Skills /><Projects /><Education /><Contact /></main><Chatbot />
    </>
  )
}
