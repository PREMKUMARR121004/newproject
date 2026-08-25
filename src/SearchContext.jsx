import React, { Children, useState } from 'react'
import { createContext } from 'react'
export const SearchContext=createContext();

export function SearchProvider({children}){
  const[search,setSearch]=useState("");
  
  return(
    <SearchContext.Provider value={{search,setSearch}}>
      {children}
    </SearchContext.Provider>
  )
}