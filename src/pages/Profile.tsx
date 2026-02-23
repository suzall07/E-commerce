import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { UseAuth } from '../hooks/UseAuth';
import { UseCart } from '../hooks/UseCart';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { UserService } from '../services/AuthService';
import type { User } from '../types';

function Profile() {
  const navigate = useNavigate();
  const { User: AuthUser, IsAuthenticated, Logout } = UseAuth();
  const { ClearCart } = UseCart();
  
  const [UserData, SetUserData] = useState<User | null>(null);
  const [Loading, SetLoading] = useState(true);
  const [Editing, SetEditing] = useState(false);
  const [Saving, SetSaving] = useState(false);
  const [SuccessMessage, SetSuccessMessage] = useState('');
  const [ErrorMessage, SetErrorMessage] = useState('');
  
  const [FormData, SetFormData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    username: ''
  });

  useEffect(() => {
    if (!IsAuthenticated) {
      navigate('/login');
      return;
    }

    const FetchUserData = async () => {
      if (!AuthUser?.id) return;
      
      try {
        SetLoading(true);
        const Data = await UserService.GetUser(AuthUser.id); 
        SetUserData(Data);
        SetFormData({
          firstname: Data.name.firstname,
          lastname: Data.name.lastname,
          email: Data.email,
          username: Data.username
        });
      } catch {
        SetErrorMessage('Failed to load profile data.');
      } finally {
        SetLoading(false);
      }
    };

    FetchUserData();
  }, [AuthUser, IsAuthenticated, navigate]);

  const HandleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    SetFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const HandleSaveChanges = async () => {
    if (!UserData?.id) return;
    
    SetSaving(true);
    SetErrorMessage('');
    SetSuccessMessage('');

    try {
      const updatedData = await UserService.UpdateUser(UserData.id, {
        email: FormData.email,
        name: {
          firstname: FormData.firstname,
          lastname: FormData.lastname
        }
      });
      
      SetUserData(updatedData);
      SetSuccessMessage('Profile updated successfully.');
      SetEditing(false);
      setTimeout(() => SetSuccessMessage(''), 3000);
    } catch {
      SetErrorMessage('Failed to update profile.');
    } finally {
      SetSaving(false);
    }
  };

  const HandleCancel = () => {
    if (UserData) {
      SetFormData({
        firstname: UserData.name.firstname,
        lastname: UserData.name.lastname,
        email: UserData.email,
        username: UserData.username
      });
    }
    SetEditing(false);
    SetErrorMessage('');
  };

  const HandleLogout = () => {
    Logout();
    ClearCart();
    navigate('/login');
  };

  if (Loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-gray">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-brand-blue border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500 font-bold uppercase text-xs tracking-widest">Loading Profile</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-gray py-12 px-4">
      <div className="max-w-4xl mx-auto space-y-8">
        
        <header className="flex items-center justify-between">
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">My Profile</h1>
            <Button variant="secondary" size="sm" onClick={() => navigate('/products')}>Back to Shop</Button>
        </header>

        <div className="bg-white rounded-[2rem] border border-border-gray shadow-sm overflow-hidden">
          {/* Header Section */}
          <div className="bg-brand-blue px-8 py-10 sm:px-12">
            <div className="flex flex-col sm:flex-row items-center gap-8">
              <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center shadow-lg transform rotate-3">
                <span className="text-3xl font-black text-brand-blue">
                  {UserData?.name.firstname?.[0]}
                  {UserData?.name.lastname?.[0]}
                </span>
              </div>
              
              <div className="text-center sm:text-left space-y-1">
                <h2 className="text-3xl font-extrabold text-white tracking-tight">
                    {UserData?.name.firstname} {UserData?.name.lastname}
                </h2>
                <p className="text-blue-100 font-medium tracking-wide">@{UserData?.username} • Member since 2024</p>
              </div>
            </div>
          </div>

          <div className="p-8 sm:p-12 space-y-10">
            {/* Status Messages */}
            {SuccessMessage && (
              <div className="p-4 bg-green-50 border border-green-100 text-green-700 rounded-xl font-bold text-sm">
                ✓ {SuccessMessage}
              </div>
            )}
            
            {ErrorMessage && (
              <div className="p-4 bg-red-50 border border-red-100 text-red-700 rounded-xl font-bold text-sm">
                ⚠ {ErrorMessage}
              </div>
            )}

            {/* Profile Info Grid */}
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <h3 className="text-lg font-bold text-gray-900">Personal Information</h3>
                {!Editing && (
                  <Button
                    variant="secondary"
                    size="sm"
                    className="rounded-xl px-4"
                    onClick={() => SetEditing(true)}
                  >
                    Edit Details
                  </Button>
                )}
              </div>

              {Editing ? (
                <div className="grid grid-cols-1 gap-6 animate-in fade-in">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                      label="First Name"
                      name="firstname"
                      value={FormData.firstname}
                      onChange={HandleInputChange}
                      placeholder="First Name"
                      disabled={Saving}
                    />
                    <Input
                      label="Last Name"
                      name="lastname"
                      value={FormData.lastname}
                      onChange={HandleInputChange}
                      placeholder="Last Name"
                      disabled={Saving}
                    />
                  </div>

                  <Input
                    label="Email Address"
                    name="email"
                    type="email"
                    value={FormData.email}
                    onChange={HandleInputChange}
                    placeholder="email@example.com"
                    disabled={Saving}
                  />

                  <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <Button
                      onClick={HandleSaveChanges}
                      loading={Saving}
                      className="flex-1 py-4 font-bold"
                    >
                      Save Changes
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={HandleCancel}
                      disabled={Saving}
                      className="sm:w-1/3 py-4"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[
                        { label: 'Email Address', value: UserData?.email },
                        { label: 'Username', value: `@${UserData?.username}` },
                        { label: 'First Name', value: UserData?.name.firstname },
                        { label: 'Last Name', value: UserData?.name.lastname }
                    ].map(field => (
                        <div key={field.label} className="space-y-1">
                             <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{field.label}</p>
                             <p className="text-lg font-bold text-gray-900">{field.value}</p>
                        </div>
                    ))}
                </div>
              )}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {[
                    { label: 'Member Status', value: 'Gold' },
                    { label: 'Reward Points', value: '1,250' }
                ].map(stat => (
                    <div key={stat.label} className="bg-gray-50 p-6 rounded-2xl text-center border border-gray-100">
                        <p className="text-2xl font-black text-gray-900">{stat.value}</p>
                        <p className="text-[9px] font-bold text-gray-500 uppercase tracking-widest mt-1">{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Logout Footer */}
            <div className="pt-10 flex flex-col items-center gap-6 border-t border-gray-100">
                <Button 
                    variant="danger" 
                    onClick={HandleLogout} 
                    className="w-full max-w-xs py-4 rounded-xl font-bold"
                >
                    Log Out of Account
                </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;