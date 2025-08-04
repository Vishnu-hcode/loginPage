import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      registeredUsers: [], // Array to store registered users
      
      signup: (username, password) => {
        const { registeredUsers } = get()
        
        // Check if username already exists
        const userExists = registeredUsers.find(user => user.username === username)
        if (userExists) {
          return false
        }
        
        // Add new user to registered users
        const newUser = { username, password }
        set({
          registeredUsers: [...registeredUsers, newUser]
        })
        return true
      },
      
      login: (username, password) => {
        const { registeredUsers } = get()
        
        // Find user in registered users
        const user = registeredUsers.find(
          user => user.username === username && user.password === password
        )
        
        if (user) {
          set({
            user: { username: user.username },
            isAuthenticated: true
          })
          return true
        }
        return false
      },
      
      logout: () => {
        set({
          user: null,
          isAuthenticated: false
        })
      },
      
      checkAuth: () => {
        return (state) => state.isAuthenticated
      }
    }),
    {
      name: 'auth-storage', // unique name for localStorage key
      partialize: (state) => ({ 
        user: state.user, 
        isAuthenticated: state.isAuthenticated,
        registeredUsers: state.registeredUsers 
      })
    }
  )
)

export default useAuthStore 