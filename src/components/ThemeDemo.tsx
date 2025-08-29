import React from 'react'
import { useDispatch } from 'react-redux'
import { useAppSelector } from '../store/hooks'
import { selectTheme, setToSystem, toggleTheme } from '../feature/theme/themeSlice'

const ThemeDemo = () => {

    const dispatch = useDispatch()
    const theme = useAppSelector(selectTheme)
  return (
    <div>
      <button onClick={()=>dispatch(toggleTheme())}>
        Toggle Theme
      </button>
      <button onClick={()=>dispatch(setToSystem())}>
        Toggle System
      </button>
      <p>Current Theme: {theme}</p>
    </div>
  )
}

export default ThemeDemo
