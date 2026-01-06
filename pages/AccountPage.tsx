
import React, { useState, useEffect } from 'react';

interface AccountPageProps {
  onNavigate: (view: 'home' | 'auth' | 'cart' | 'account') => void;
  user: any;
  onUpdateUser: (updatedUser: any) => void;
}

const AccountPage: React.FC<AccountPageProps> = ({ onNavigate, user, onUpdateUser }) => {
  const [formData, setFormData] = useState({
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ')[1] || '',
    email: user?.emailOrPhone || '',
    address: user?.address || '',
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: ''
  });

  const [status, setStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSaveChanges = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    // Bazadagi barcha foydalanuvchilarni olish
    const allUsers = JSON.parse(localStorage.getItem('db_users') || '[]');
    const userInDb = allUsers.find((u: any) => u.id === user.id);

    if (!userInDb) {
      setStatus({ type: 'error', message: 'User not found in database!' });
      return;
    }

    // Parolni o'zgartirish tekshiruvi
    let finalPassword = userInDb.password;
    if (formData.newPassword) {
      // Joriy parol to'g'riligini tekshirish
      if (formData.currentPassword !== userInDb.password) {
        setStatus({ type: 'error', message: 'Current password is incorrect!' });
        return;
      }
      // Yangi parollar mosligini tekshirish
      if (formData.newPassword !== formData.confirmNewPassword) {
        setStatus({ type: 'error', message: 'New passwords do not match!' });
        return;
      }
      finalPassword = formData.newPassword;
    }

    // Yangilangan obyektni tayyorlash
    const updatedUser = {
      ...userInDb, // barcha eski ma'lumotlar (id, va h.k)
      name: `${formData.firstName} ${formData.lastName}`.trim(),
      emailOrPhone: formData.email,
      address: formData.address,
      password: finalPassword
    };

    // 1. Ma'lumotlar bazasini yangilash (LocalStorage db_users)
    const updatedDb = allUsers.map((u: any) => u.id === user.id ? updatedUser : u);
    localStorage.setItem('db_users', JSON.stringify(updatedDb));

    // 2. Joriy sessiyani yangilash
    if (localStorage.getItem('exclusive_user')) {
      localStorage.setItem('exclusive_user', JSON.stringify(updatedUser));
    } else {
      sessionStorage.setItem('exclusive_user', JSON.stringify(updatedUser));
    }

    // 3. App state'ni yangilash
    onUpdateUser(updatedUser);
    
    setStatus({ type: 'success', message: 'Changes saved successfully!' });
    
    // Parol maydonlarini tozalash
    setFormData(prev => ({
      ...prev,
      currentPassword: '',
      newPassword: '',
      confirmNewPassword: ''
    }));

    setTimeout(() => setStatus(null), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-20 gap-4">
        <div className="text-sm">
          <span className="text-zinc-500 cursor-pointer hover:text-black dark:hover:text-white" onClick={() => onNavigate('home')}>Home</span>
          <span className="text-zinc-500 mx-2">/</span>
          <span className="dark:text-white font-medium">My Account</span>
        </div>
        <div className="text-sm">
          <span className="dark:text-white">Welcome! </span>
          <span className="text-[#DB4444] font-medium">{user?.name || 'User'}</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
        <aside className="w-full lg:w-64 space-y-10">
          <div>
            <h3 className="font-semibold mb-4 dark:text-white">Manage My Account</h3>
            <ul className="ml-8 space-y-3 text-sm">
              <li className="text-[#DB4444] cursor-pointer font-medium">My Profile</li>
              <li className="text-zinc-500 hover:text-black dark:hover:text-white cursor-pointer transition-colors">Address Book</li>
              <li className="text-zinc-500 hover:text-black dark:hover:text-white cursor-pointer transition-colors">My Payment Options</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 dark:text-white">My Orders</h3>
            <ul className="ml-8 space-y-3 text-sm">
              <li className="text-zinc-500 hover:text-black dark:hover:text-white cursor-pointer transition-colors">My Returns</li>
              <li className="text-zinc-500 hover:text-black dark:hover:text-white cursor-pointer transition-colors">My Cancellations</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 dark:text-white">My WishList</h3>
          </div>
        </aside>

        <div className="flex-1 bg-white dark:bg-zinc-900 shadow-[0_0_15px_rgba(0,0,0,0.05)] rounded-sm p-8 md:p-12 lg:p-16 border border-zinc-50 dark:border-zinc-800">
          <h2 className="text-xl font-medium text-[#DB4444] mb-10">Edit Your Profile</h2>

          {status && (
            <div className={`mb-8 p-4 rounded text-sm font-medium animate-in fade-in ${
              status.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
              {status.message}
            </div>
          )}

          <form onSubmit={handleSaveChanges} className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              <div className="space-y-2">
                <label className="text-sm dark:text-zinc-300">First Name</label>
                <input 
                  type="text" 
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="w-full bg-[#F5F5F5] dark:bg-zinc-800 border-none rounded px-4 py-3 text-sm focus:ring-1 focus:ring-zinc-400 dark:text-white outline-none" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm dark:text-zinc-300">Last Name</label>
                <input 
                  type="text" 
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="w-full bg-[#F5F5F5] dark:bg-zinc-800 border-none rounded px-4 py-3 text-sm focus:ring-1 focus:ring-zinc-400 dark:text-white outline-none" 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              <div className="space-y-2">
                <label className="text-sm dark:text-zinc-300">Email</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-[#F5F5F5] dark:bg-zinc-800 border-none rounded px-4 py-3 text-sm focus:ring-1 focus:ring-zinc-400 dark:text-white outline-none" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm dark:text-zinc-300">Address</label>
                <input 
                  type="text" 
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full bg-[#F5F5F5] dark:bg-zinc-800 border-none rounded px-4 py-3 text-sm focus:ring-1 focus:ring-zinc-400 dark:text-white outline-none" 
                />
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-sm dark:text-zinc-300">Password Changes</label>
              <div className="space-y-4">
                <input 
                  type="password" 
                  name="currentPassword"
                  value={formData.currentPassword}
                  onChange={handleInputChange}
                  className="w-full bg-[#F5F5F5] dark:bg-zinc-800 border-none rounded px-4 py-3 text-sm focus:ring-1 focus:ring-zinc-400 dark:text-white outline-none" 
                  placeholder="Current Password"
                />
                <input 
                  type="password" 
                  name="newPassword"
                  value={formData.newPassword}
                  onChange={handleInputChange}
                  className="w-full bg-[#F5F5F5] dark:bg-zinc-800 border-none rounded px-4 py-3 text-sm focus:ring-1 focus:ring-zinc-400 dark:text-white outline-none" 
                  placeholder="New Password"
                />
                <input 
                  type="password" 
                  name="confirmNewPassword"
                  value={formData.confirmNewPassword}
                  onChange={handleInputChange}
                  className="w-full bg-[#F5F5F5] dark:bg-zinc-800 border-none rounded px-4 py-3 text-sm focus:ring-1 focus:ring-zinc-400 dark:text-white outline-none" 
                  placeholder="Confirm New Password"
                />
              </div>
            </div>

            <div className="flex justify-end items-center gap-8 pt-4">
              <button 
                type="button" 
                onClick={() => onNavigate('home')}
                className="text-sm font-medium hover:text-[#DB4444] transition-colors dark:text-white"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="bg-[#DB4444] text-white px-12 py-4 rounded font-medium hover:bg-[#b63939] transition-all shadow-md active:scale-95"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
