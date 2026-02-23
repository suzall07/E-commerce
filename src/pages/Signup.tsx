import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { authService } from '../services/AuthService'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'

function Signup() {
  const navigate = useNavigate()
  
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: '',
    firstname: '',
    lastname: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Use the actual signup API
      await authService.signup({
        email: formData.email,
        username: formData.username,
        password: formData.password,
        name: {
          firstname: formData.firstname,
          lastname: formData.lastname
        }
      })
      
      // Navigate to login with a success message
      navigate('/login', { 
        state: { message: 'Account created successfully! You can now log in with your new credentials.' }
      })
    } catch {
      setError('Registration failed. Please check your information and try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-surface-gray flex items-center justify-center p-4 py-12">
      <div className="bg-white p-10 lg:p-12 rounded-[2.5rem] w-full max-w-xl shadow-xl border border-border-gray">
        <div className="text-center mb-10">
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight uppercase">
                Create Account
            </h1>
            <p className="text-gray-500 font-medium">
                Join our e-commerce platform today
            </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-100 text-red-600 px-5 py-3 rounded-xl mb-6 text-sm font-semibold animate-in fade-in">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Input
              label="First Name"
              name="firstname"
              value={formData.firstname}
              onChange={handleChange}
              placeholder="John"
              required
            />
            <Input
              label="Last Name"
              name="lastname"
              value={formData.lastname}
              onChange={handleChange}
              placeholder="Doe"
              required
            />
          </div>

          <Input
            label="Email Address"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            required
          />

          <Input
            label="Username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="johndoe"
            required
          />

          <Input
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
            required
            helperText="Minimum 6 characters"
          />

          <Button
            type="submit"
            loading={loading}
            className="w-full py-4 rounded-xl font-bold mt-2"
          >
            Create Account
          </Button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-10 font-medium">
          Already have an account?{' '}
          <Link to="/login" className="text-brand-blue hover:text-brand-blue-hover font-bold tracking-tight">
            Log in here
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Signup