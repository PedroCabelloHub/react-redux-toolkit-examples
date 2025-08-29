import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../../store";

type LoginPayload = {
  userId: string;
  password: string;
};

type AuthState = {
  userId: string | null;
  isAuthenticated: boolean;
};

const initialState: AuthState = {
  userId: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action: PayloadAction<LoginPayload>) => {
      if (action.payload.password === "123456") {
        state.userId = action.payload.userId;
        state.isAuthenticated = true;
        alert("Login successfuly")
      }else {
        state.isAuthenticated = false
        alert("Invalid password")
      }
    },
    logout: (state) => {
      state.userId = null;
      state.isAuthenticated = false;
    },
  },
});


export const {login, logout} = authSlice.actions

export const userId = (state: RootState) => state.auth.userId

export const isAuthenticated = (state : RootState) => state.auth.isAuthenticated

export default  authSlice.reducer