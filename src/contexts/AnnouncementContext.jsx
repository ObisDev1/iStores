import React, { createContext, useContext, useState } from 'react'

const AnnouncementContext = createContext()

export const useAnnouncement = () => {
  const context = useContext(AnnouncementContext)
  if (!context) {
    throw new Error('useAnnouncement must be used within AnnouncementProvider')
  }
  return context
}

export const AnnouncementProvider = ({ children }) => {
  const [isAnnouncementVisible, setIsAnnouncementVisible] = useState(true)

  return (
    <AnnouncementContext.Provider value={{
      isAnnouncementVisible,
      setIsAnnouncementVisible
    }}>
      {children}
    </AnnouncementContext.Provider>
  )
}