import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../feature/counter/counterSlice"
import themeReducer from "../feature/theme/themeSlice"
import authReducer from "../feature/auth/authSlice"
import userReducer from "../feature/users/userSlice"
export const store = configureStore({
    reducer:{
        counter: counterReducer,
        theme : themeReducer,
        auth :  authReducer,
        users: userReducer
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch