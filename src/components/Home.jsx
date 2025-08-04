import { useNavigate } from 'react-router-dom'
import useAuthStore from '../store/authStore'

const Home = () => {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 p-4 flex items-center justify-center">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-2xl animate-slide-up">
        <div className="text-center mb-8 pb-6 border-b-2 border-gray-100">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Welcome to Your Dashboard</h1>
          <p className="text-gray-600 text-lg">You have successfully logged in!</p>
        </div>
        
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 mb-8 border border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">User Information</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-3 border-b border-gray-200 last:border-b-0">
              <span className="font-semibold text-gray-700">Username:</span>
              <span className="text-gray-800">{user?.username}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-gray-200 last:border-b-0">
              <span className="font-semibold text-gray-700">Password:</span>
              <span className="text-gray-800">{user?.password}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-gray-200 last:border-b-0">
              <span className="font-semibold text-gray-700">Login Status:</span>
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                Active
              </span>
            </div>
          </div>
        </div>
        
        {/* <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">What you can do here:</h3>
          <ul className="space-y-3">
            <li className="flex items-center text-gray-700">
              <span className="text-blue-500 font-bold mr-3">✓</span>
              View your profile information
            </li>
            <li className="flex items-center text-gray-700">
              <span className="text-blue-500 font-bold mr-3">✓</span>
              Manage your settings
            </li>
            <li className="flex items-center text-gray-700">
              <span className="text-blue-500 font-bold mr-3">✓</span>
              Access your dashboard
            </li>
            <li className="flex items-center text-gray-700">
              <span className="text-blue-500 font-bold mr-3">✓</span>
              Logout when you're done
            </li>
          </ul>
        </div> */}
        
        <div className="text-center mb-8">
          <button 
            onClick={handleLogout} 
            className="bg-gradient-to-r from-red-500 to-red-600 text-white py-4 px-8 rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
          >
            Logout
          </button>
        </div>
        
        <div className="text-center pt-6 border-t border-gray-200">
          <p className="text-gray-500 text-sm italic">
            Your session is saved in localStorage and will persist across browser refreshes
          </p>
        </div>
      </div>
    </div>
  )
}

export default Home 