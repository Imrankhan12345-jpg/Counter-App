import { createContext,useState } from "react";

export const ThemeContext = createContext()

export function ThemeProvider({children}){
    const [theme,setTheme] = useState("light") // default theme light

     const toggleTheme=(prev)=>{
        prev == "light" ? setTheme("dark") : setTheme("light")
     }
     return(
        <ThemeContext.Provider
          value={{
            theme,
            toggleTheme
          }}
          >{children}</ThemeContext.Provider>
     )

}