import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { getUsers } from '../feature/users/userSlice'

const Users = () => {
    const dispatch = useAppDispatch()
    const {users, status, error} = useAppSelector(state => state.users)

    useEffect(()=>{
        if(status === "idle"){
            dispatch(getUsers())
        }
    },[])

    if(status === "loading"){
        return <div>Loading...</div>
    }

    if(status === 'failed'){
       <div>
         {error}
         <button onClick={()=>dispatch(getUsers())}>
            retry
         </button>
       </div>
   
    }
  return (
    <div>
      <h1>Users</h1>
      {
        users.map((user, i)=>(<div key={i}>{user.name}</div>))
      }
    </div>
  )
}

export default Users
