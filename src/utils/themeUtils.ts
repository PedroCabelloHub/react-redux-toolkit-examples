import {store} from "../store"
import { setToSystem, toggleTheme } from '../feature/theme/themeSlice'

export const applyTheme = (theme: "light" | "dark" | "system"): void => {
  if (theme === "system") {
    const prefersDark = window.matchMedia(
      "(prefers-color-theme: dark)"
    ).matches;
    document.documentElement.classList.toggle("dark-theme", prefersDark);
    document.documentElement.classList.toggle("light-theme", !prefersDark);
  } else {
    document.documentElement.classList.toggle("dark-theme", theme === "dark");
    document.documentElement.classList.toggle("light-theme", theme === "light");
  }
};

export const initialTheme = ():void => {
    const currentState = store.getState()
    applyTheme(currentState.theme.mode)


    store.subscribe(()=>{
        const state = store.getState()
        applyTheme(state.theme.mode)
    })

    if(currentState.theme.mode === "system"){
        window.matchMedia(
            "(prefers-color-theme: dark)"
          ).addEventListener('change',(e)=>{
            applyTheme('system')
          })
    }
}


export const toggleAppTheme =():void =>{
    const currentState = store.getState()
    const currentTheme = currentState.theme.mode

    if (currentTheme === "system"){
        store.dispatch(setToSystem())
    }else{
        store.dispatch(toggleTheme())
    }
}

