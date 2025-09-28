import React, { createContext, useState } from 'react'
export const AppContext = createContext(null)
const AppContextProvider = ({children}) => {
    const [openForm,setOpenForm] = useState(false)

    const value = {
        openForm,
        setOpenForm
    }
    
  return (
    <div>
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    </div>
  )
}

export default AppContextProvider