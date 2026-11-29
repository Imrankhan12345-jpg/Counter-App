import { createContext,useState } from "react";

export const MyContext = createContext()

export function CounterProvider({children}){
    const[count,setCount] = useState(0)
    
    const setIncrement=()=>{
       setCount(count + 1)
    }

    const setDecrement=()=>{
        if(count > 0){
            setCount(count - 1)
        }
    }

    const setReset=()=>{
        setCount(0)
    }

    return(
        <MyContext.Provider
        value={{
          count,
          setIncrement,
          setDecrement,
          setReset
        }}>{children}</MyContext.Provider>
    )
}