import { useEffect, useState } from 'react'

function App() {
  const [theme, setTheme] = useState('light')

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  return (
    <>
      <div>
        Hello
      </div>
      <button onClick={toggleTheme} >Coucou</button>
    </>
  )
}

export default App
