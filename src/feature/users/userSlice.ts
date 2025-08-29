import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { fetchUser } from "../../services/api"

interface User{
    name: string
    email: string
    username: string
}

interface UserState {
    users: User[]
    status : 'idle' | 'loading' | 'succeeded' | 'failed'
    error : string | null;
}

const initialState: UserState = {
    users: [],
    status : 'idle',
    error: null
}

export const getUsers = createAsyncThunk('users/getUsers', async()=>{
    return await fetchUser()
})

const userSlice = createSlice({
    name: 'users',
    initialState,
    reducers:{},
    extraReducers: (builder)=> {
        builder.addCase(getUsers.pending, (state)=>{
            state.status = 'loading'
        })
        .addCase(getUsers.fulfilled,(state,action)=>{
            state.status = 'succeeded'
            state.users = action.payload
        })
        .addCase(getUsers.rejected, (state,action)=>{
            state.status = 'failed'
            state.error = action.error.message || "An error ocurred"
        })
    },
})


export default userSlice.reducer