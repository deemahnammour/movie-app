import { useEffect, useState } from 'react'

const useDebounce  = <T,> (value:T , delay:number):T => {

    const [debounce , setDebounce] = useState(value)

    useEffect(()=>{
        const timeout = setTimeout( () => {
            setDebounce(value)
        },delay)

            return ()=>{
            clearTimeout(timeout)
            }

    },[value,delay])
    return debounce; 
}

export default useDebounce