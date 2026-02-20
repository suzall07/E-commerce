import { useState, useEffect } from 'react';
import { UseAuth } from '../hooks/UseAuth';
import { UseCart } from '../hooks/UseCart';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { UserService } from '../services/UserService';
import type { User } from '../types';

function Profile() {
  const { User: AuthUser, Logout } = UseAuth();
  const { ClearCart } = UseCart();
  const [UserData, SetUserData] = useState<User | null>(null);
  const [Loading, SetLoading] = useState(true);
  const [Editing, SetEditing] = useState(false);
  const [FormData, SetFormData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    username: ''
  });

  useEffect(() => {
    const FetchUserData = async () => {
      if (!AuthUser?.id) return;
      try {
        const Data = await UserService.GetUser(AuthUser.id);
        SetUserData(Data);
        SetFormData({
          firstname: Data.name.firstname,
          lastname: Data.name.lastname,
          email: Data.email,
          username: Data.username
        });
      } catch (error) {
        console.error('Failed to fetch user data:', error);
      } finally {
        SetLoading(false);
      }
    };

    FetchUserData();
  }, [AuthUser]);

  const HandleLogout = () => {
    Logout();
    ClearCart();
  };

  if (Loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-8">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
                <span className="text-3xl font-bold text-blue-600">
                  {UserData?.name.firstname[0]}{UserData?.name.lastname[0]}
                </span>
              </div>
              <div className="text-white">
                <h1 className="text-2xl font-bold">
                  {UserData?.name.firstname} {UserData?.name.lastname}
                </h1>
                <p className="text-blue-100">@{UserData?.username}</p>
              </div>
            </div>
          </div>

          {/* Profile Info */}
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Profile Information</h2>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => SetEditing(!Editing)}
              >
                {Editing ? 'Cancel' : 'Edit Profile'}
              </Button>
            </div>

            {Editing ? (
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="First Name"
                    value={FormData.firstname}
                    onChange={(e) => SetFormData({ ...FormData, firstname: e.target.value })}
                  />
                  <Input
                    label="Last Name"
                    value={FormData.lastname}
                    onChange={(e) => SetFormData({ ...FormData, lastname: e.target.value })}
                  />
                </div>
                <Input
                  label="Email"
                  type="email"
                  value={FormData.email}
                  onChange={(e) => SetFormData({ ...FormData, email: e.target.value })}
                />
                <Input
                  label="Username"
                  value={FormData.username}
                  onChange={(e) => SetFormData({ ...FormData, username: e.target.value })}
                  disabled
                  helperText="Username cannot be changed"
                />
                <Button type="submit" className="w-full">
                  Save Changes
                </Button>
              </form>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-500">Full Name</label>
                  <p className="text-gray-900 font-medium">
                    {UserData?.name.firstname} {UserData?.name.lastname}
                  </p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Email</label>
                  <p className="text-gray-900 font-medium">{UserData?.email}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Username</label>
                  <p className="text-gray-900 font-medium">@{UserData?.username}</p>
                </div>
              </div>
            )}

            <div className="border-t border-gray-200 mt-8 pt-6">
              <Button variant="danger" onClick={HandleLogout} className="w-full">
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;