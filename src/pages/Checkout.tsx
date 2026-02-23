import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { UseCart } from '../hooks/UseCart'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'

interface CheckoutFormData {
  email: string
  firstName: string
  lastName: string
  address: string
  city: string
  zipCode: string
  cardNumber: string
  expiry: string
  cvv: string
}

interface FormErrors {
  [key: string]: string
}

function Checkout() {
  const navigate = useNavigate()
  const { Items, TotalPrice, ClearCart } = UseCart()
  
  const [formData, setFormData] = useState<CheckoutFormData>({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zipCode: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (Items.length === 0) {
    navigate('/products')
    return null
  }

  const validateForm = () => {
    const newErrors: FormErrors = {}
    if (!formData.email.includes('@')) newErrors.email = 'Valid email is required'
    if (!formData.firstName) newErrors.firstName = 'First name is required'
    if (!formData.lastName) newErrors.lastName = 'Last name is required'
    if (!formData.address) newErrors.address = 'Address is required'
    if (!formData.city) newErrors.city = 'City is required'
    if (!formData.zipCode) newErrors.zipCode = 'ZIP code is required'
    if (formData.cardNumber.length < 16) newErrors.cardNumber = 'Valid 16-digit card number is required'
    if (!formData.expiry.includes('/')) newErrors.expiry = 'Expiry date (MM/YY) is required'
    if (formData.cvv.length < 3) newErrors.cvv = 'Valid CVV is required'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      setIsSubmitting(true)
      // Simulate API call
      setTimeout(() => {
        ClearCart()
        setIsSubmitting(false)
        navigate('/order-success')
      }, 1500)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[name]
        return newErrors
      })
    }
  }

  return (
    <div className="min-h-screen bg-surface-gray py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Checkout</h1>
          <p className="text-gray-500 font-medium mt-2">Complete your order by filling in the details below</p>
        </header>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Form Sections */}
          <div className="lg:col-span-8 space-y-8">
            {/* Contact Information */}
            <section className="bg-white p-8 rounded-3xl border border-border-gray shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Contact Information</h2>
              <Input
                label="Email Address"
                name="email"
                type="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleInputChange}
                error={errors.email}
                required
              />
            </section>

            {/* Shipping Details */}
            <section className="bg-white p-8 rounded-3xl border border-border-gray shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Shipping Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="First Name"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  error={errors.firstName}
                  required
                />
                <Input
                  label="Last Name"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  error={errors.lastName}
                  required
                />
              </div>
              <div className="mt-4">
                <Input
                  label="Shipping Address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  error={errors.address}
                  required
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                <Input
                  label="City"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  error={errors.city}
                  required
                />
                <Input
                  label="ZIP / Postal Code"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleInputChange}
                  error={errors.zipCode}
                  required
                />
              </div>
            </section>

            {/* Payment Details */}
            <section className="bg-white p-8 rounded-3xl border border-border-gray shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Payment Method</h2>
              <div className="space-y-4">
                <Input
                  label="Card Number"
                  name="cardNumber"
                  placeholder="0000 0000 0000 0000"
                  value={formData.cardNumber}
                  onChange={handleInputChange}
                  error={errors.cardNumber}
                  required
                />
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Expiry (MM/YY)"
                    name="expiry"
                    placeholder="MM/YY"
                    value={formData.expiry}
                    onChange={handleInputChange}
                    error={errors.expiry}
                    required
                  />
                  <Input
                    label="CVV"
                    name="cvv"
                    placeholder="123"
                    value={formData.cvv}
                    onChange={handleInputChange}
                    error={errors.cvv}
                    required
                  />
                </div>
              </div>
            </section>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-4">
            <div className="bg-white p-8 rounded-[2rem] border border-border-gray shadow-sm sticky top-28 space-y-6">
              <h2 className="text-xl font-bold text-gray-900 tracking-tight pb-4 border-b border-border-gray">Order Summary</h2>
              
              <div className="max-h-60 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
                {Items.map(item => (
                  <div key={item.product.id} className="flex justify-between gap-4">
                    <div className="flex gap-3">
                      <div className="w-12 h-12 flex-shrink-0 bg-white border border-gray-100 rounded-lg p-1">
                        <img src={item.product.image} alt={item.product.title} className="w-full h-full object-contain" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-gray-900 truncate">{item.product.title}</p>
                        <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-gray-900">${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-4 border-t border-border-gray">
                <div className="flex justify-between text-gray-600 font-medium">
                  <span>Subtotal</span>
                  <span>${TotalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600 font-medium">
                  <span>Shipping</span>
                  <span className="text-green-600 font-bold uppercase text-xs tracking-widest">Free</span>
                </div>
                <div className="pt-4 border-t border-border-gray flex justify-between items-end">
                  <span className="text-gray-900 font-extrabold uppercase text-sm tracking-widest">Total</span>
                  <span className="text-3xl font-black text-brand-blue tracking-tighter">
                    ${TotalPrice.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="pt-6">
                <Button 
                  type="submit"
                  variant="primary" 
                  size="lg" 
                  className="w-full py-4 text-lg"
                  loading={isSubmitting}
                >
                  Pay & Place Order
                </Button>
                <Link 
                  to="/cart"
                  className="block text-center text-sm font-bold text-gray-500 hover:text-brand-blue transition-colors mt-6 uppercase tracking-widest"
                >
                  ← Back to Cart
                </Link>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Checkout
