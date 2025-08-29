import React from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { isAuthenticated, login, logout } from '../feature/auth/authSlice'

const AuthTest = () => {
    const dispatch = useAppDispatch()
    const isAuthorized = useAppSelector(isAuthenticated)
  return (
    <div>
      <button onClick={()=>dispatch(login({userId: '1', password:'123456'}))}>Login</button>
      {isAuthorized && (<p>Authorized</p>)}
      {isAuthorized && (<button onClick={()=>dispatch(logout())}>Logout</button>)}
    </div>
  )
}

export default AuthTest
