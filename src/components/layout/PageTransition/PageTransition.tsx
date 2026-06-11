import { useEffect, useState } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'

export function PageTransition() {
  const outlet = useOutlet()
  const location = useLocation()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(false)
    const id = requestAnimationFrame(() => setVisible(true))
    return () => cancelAnimationFrame(id)
  }, [location.pathname])

  return (
    <div
      className="transition-opacity duration-300 ease-out"
      style={{ opacity: visible ? 1 : 0 }}
    >
      {outlet}
    </div>
  )
}
