import { useState, useEffect } from 'react'
import { useNavigate, Navigate, Link, useLocation } from 'react-router-dom'
import { useAuthStore } from '../store/AuthStore'
import { authService, UserService } from '../services/AuthService'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'

function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login, isAuthenticated } = useAuthStore()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (location.state?.message) {
      setSuccess(location.state.message)
      window.history.replaceState({}, document.title)
    }
  }, [location])

  if (isAuthenticated) {
    return <Navigate to="/products" replace />
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      const data = await authService.login({ username, password })
      
      // Retrieve user information for the session
      const localUser = authService.getLocalUserByUsername(username);

      let userData;
      if (localUser) {
        userData = localUser;
      } else {
        // Fetch original user data for demo accounts
        userData = await UserService.GetUser(1);
      }
      
      login(data.token, userData)
      navigate('/products')
    } catch {
      setError('Invalid username or password. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-surface-gray flex items-center justify-center p-4">
      <div className="bg-white p-10 lg:p-12 rounded-[2.5rem] w-full max-w-lg shadow-xl border border-border-gray">
        <div className="text-center mb-10">
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight uppercase">
                Welcome Back
            </h1>
            <p className="text-gray-500 font-medium mt-2">
                Sign in to your account to continue
            </p>
        </div>

        {success && (
          <div className="bg-green-50 border border-green-100 text-green-600 px-5 py-3 rounded-xl mb-6 text-sm font-semibold animate-in fade-in">
            {success}
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-100 text-red-600 px-5 py-3 rounded-xl mb-6 text-sm font-semibold animate-in fade-in">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="johndoe"
            required
          />

          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />

          <Button
            type="submit"
            loading={loading}
            className="w-full py-4 rounded-xl font-bold mt-2"
          >
            Login
          </Button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-8 font-medium">
          Don't have an account?{' '}
          <Link to="/signup" className="text-brand-blue hover:text-brand-blue-hover font-bold tracking-tight">
            Sign up now
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login