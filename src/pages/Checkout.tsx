import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UseCart } from '../hooks/UseCart';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Modal from '../components/ui/Modal';

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  city: string;
  zipCode: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvv: string;
}

interface FormErrors {
  [key: string]: string;
}

function Checkout() {
  const navigate = useNavigate();
  const { Items, TotalPrice, ClearCart } = UseCart();
  const [Step, SetStep] = useState(1);
  const [Loading, SetLoading] = useState(false);
  const [ShowSuccessModal, SetShowSuccessModal] = useState(false);
  
  const [FormData, SetFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: ''
  });

  const [Errors, SetErrors] = useState<FormErrors>({});

  const ValidateStep = (): boolean => {
    const NewErrors: FormErrors = {};

    if (Step === 1) {
      if (!FormData.firstName.trim()) NewErrors.firstName = 'First name is required';
      if (!FormData.lastName.trim()) NewErrors.lastName = 'Last name is required';
      if (!FormData.email.trim()) {
        NewErrors.email = 'Email is required';
      } else if (!/\S+@\S+\.\S+/.test(FormData.email)) {
        NewErrors.email = 'Email is invalid';
      }
      if (!FormData.address.trim()) NewErrors.address = 'Address is required';
      if (!FormData.city.trim()) NewErrors.city = 'City is required';
      if (!FormData.zipCode.trim()) NewErrors.zipCode = 'Zip code is required';
    } else if (Step === 2) {
      if (!FormData.cardNumber.trim()) {
        NewErrors.cardNumber = 'Card number is required';
      } else if (!/^\d{16}$/.test(FormData.cardNumber.replace(/\s/g, ''))) {
        NewErrors.cardNumber = 'Card number must be 16 digits';
      }
      if (!FormData.cardExpiry.trim()) {
        NewErrors.cardExpiry = 'Expiry date is required';
      } else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(FormData.cardExpiry)) {
        NewErrors.cardExpiry = 'Expiry date must be MM/YY';
      }
      if (!FormData.cardCvv.trim()) {
        NewErrors.cardCvv = 'CVV is required';
      } else if (!/^\d{3,4}$/.test(FormData.cardCvv)) {
        NewErrors.cardCvv = 'CVV must be 3 or 4 digits';
      }
    }

    SetErrors(NewErrors);
    return Object.keys(NewErrors).length === 0;
  };

  const HandleNext = () => {
    if (ValidateStep()) {
      SetStep(Step + 1);
    }
  };

  const HandleBack = () => {
    SetStep(Step - 1);
  };

  const HandleSubmit = async () => {
    if (!ValidateStep()) return;

    SetLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    SetLoading(false);
    SetShowSuccessModal(true);
    ClearCart();
  };

  const HandleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    SetFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (Errors[name]) {
      SetErrors(prev => {
        const New = { ...prev };
        delete New[name];
        return New;
      });
    }
  };

  const FormatCardNumber = (e: React.ChangeEvent<HTMLInputElement>) => {
    const Value = e.target.value.replace(/\s/g, '');
    if (/^\d*$/.test(Value)) {
      const Parts = [];
      for (let i = 0; i < Value.length; i += 4) {
        Parts.push(Value.slice(i, i + 4));
      }
      const formatted = Parts.join(' ');
      
      SetFormData(prev => ({ ...prev, cardNumber: formatted }));
      
      // Update the input value directly for immediate feedback
        // Note: Controlled component via state is better, so just updating state is enough if value={FormData.cardNumber} is set correctly.
        // But the original code was mutating e.target.value which is anti-pattern in React but standard in some controlled input masks.
        // I will follow the original pattern of updating state.
    }
  };

  const FormatExpiry = (e: React.ChangeEvent<HTMLInputElement>) => {
    let Value = e.target.value.replace(/\D/g, '');
    if (Value.length >= 2) {
      Value = Value.slice(0, 2) + '/' + Value.slice(2, 4);
    }
    SetFormData(prev => ({ ...prev, cardExpiry: Value }));
  };

  if (Items.length === 0 && !ShowSuccessModal) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
          <p className="text-gray-600 mb-8">Add some items to your cart before checking out.</p>
          <Button onClick={() => navigate('/products')}>
            Browse Products
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center">
            <div className={`flex-1 text-center ${Step >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>
              <span className="text-sm font-medium">Shipping</span>
            </div>
            <div className={`flex-1 text-center ${Step >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>
              <span className="text-sm font-medium">Payment</span>
            </div>
            <div className={`flex-1 text-center ${Step >= 3 ? 'text-blue-600' : 'text-gray-400'}`}>
              <span className="text-sm font-medium">Review</span>
            </div>
          </div>
          <div className="relative mt-2">
            <div className="absolute top-0 left-0 h-1 bg-gray-200 w-full" />
            <div
              className="absolute top-0 left-0 h-1 bg-blue-600 transition-all duration-300"
              style={{ width: `${(Step / 3) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 md:p-8">
          {/* Step 1: Shipping Information */}
          {Step === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900">Shipping Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="First Name"
                  name="firstName"
                  value={FormData.firstName}
                  onChange={HandleInputChange}
                  error={Errors.firstName}
                />
                <Input
                  label="Last Name"
                  name="lastName"
                  value={FormData.lastName}
                  onChange={HandleInputChange}
                  error={Errors.lastName}
                />
              </div>

              <Input
                label="Email"
                name="email"
                type="email"
                value={FormData.email}
                onChange={HandleInputChange}
                error={Errors.email}
              />

              <Input
                label="Address"
                name="address"
                value={FormData.address}
                onChange={HandleInputChange}
                error={Errors.address}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="City"
                  name="city"
                  value={FormData.city}
                  onChange={HandleInputChange}
                  error={Errors.city}
                />
                <Input
                  label="Zip Code"
                  name="zipCode"
                  value={FormData.zipCode}
                  onChange={HandleInputChange}
                  error={Errors.zipCode}
                />
              </div>
            </div>
          )}

          {/* Step 2: Payment Information */}
          {Step === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900">Payment Information</h2>
              
              <Input
                label="Card Number"
                name="cardNumber"
                value={FormData.cardNumber}
                onChange={FormatCardNumber}
                maxLength={19}
                placeholder="0000 0000 0000 0000"
                error={Errors.cardNumber}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Expiry Date"
                  name="cardExpiry"
                  value={FormData.cardExpiry}
                  onChange={FormatExpiry}
                  maxLength={5}
                  placeholder="MM/YY"
                  error={Errors.cardExpiry}
                />
                <Input
                  label="CVV"
                  name="cardCvv"
                  value={FormData.cardCvv}
                  onChange={HandleInputChange}
                  maxLength={4}
                  placeholder="123"
                  error={Errors.cardCvv}
                />
              </div>
            </div>
          )}

          {/* Step 3: Review Order */}
          {Step === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900">Review Order</h2>
              
              <div className="bg-gray-50 rounded-lg p-4 space-y-4">
                <div className="border-b border-gray-200 pb-4">
                  <h3 className="font-medium text-gray-900 mb-2">Shipping Details</h3>
                  <p className="text-gray-600">{FormData.firstName} {FormData.lastName}</p>
                  <p className="text-gray-600">{FormData.address}</p>
                  <p className="text-gray-600">{FormData.city}, {FormData.zipCode}</p>
                  <p className="text-gray-600">{FormData.email}</p>
                </div>

                <div className="border-b border-gray-200 pb-4">
                  <h3 className="font-medium text-gray-900 mb-2">Payment Details</h3>
                  <p className="text-gray-600">Card ending in {FormData.cardNumber.slice(-4)}</p>
                </div>

                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Order Summary</h3>
                  {Items.map((Item: import('../types').CartItem) => (
                    <div key={Item.product.id} className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>{Item.product.title} x {Item.quantity}</span>
                      <span>${(Item.product.price * Item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                  <div className="flex justify-between font-bold text-gray-900 mt-2 pt-2 border-t border-gray-200">
                    <span>Total</span>
                    <span>${TotalPrice.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="mt-8 flex justify-between">
            {Step > 1 ? (
              <Button variant="secondary" onClick={HandleBack} disabled={Loading}>
                Back
              </Button>
            ) : (
              <div /> // Spacer
            )}
            
            <Button 
              onClick={Step === 3 ? HandleSubmit : HandleNext}
              disabled={Loading}
            >
              {Loading ? (
                <span className="flex items-center">
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Processing...
                </span>
              ) : (
                Step === 3 ? 'Place Order' : 'Next'
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <Modal
        isOpen={ShowSuccessModal}
        onClose={() => {
          SetShowSuccessModal(false);
          navigate('/');
        }}
        title="Order Placed Successfully!"
      >
        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <p className="text-gray-600 mb-6">
            Thank you for your purchase. We have sent a confirmation email to {FormData.email}.
          </p>
          <Button onClick={() => navigate('/')}>
            Continue Shopping
          </Button>
        </div>
      </Modal>
    </div>
  );
}

export default Checkout;