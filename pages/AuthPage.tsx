
import React, { useState } from 'react';
import { useAppDispatch } from '../store/hooks';
import { setUser } from '../store/slices/authSlice';

interface User {
  id: string;
  name: string;
  emailOrPhone: string;
  password: string;
}

interface AuthPageProps {
  initialMode?: 'signup' | 'login';
  onAuthSuccess?: () => void;
}

const LocalDB = {
  getUsers: (): User[] => {
    const data = localStorage.getItem('db_users');
    return data ? JSON.parse(data) : [];
  },
  saveUser: (user: User) => {
    const users = LocalDB.getUsers();
    users.push(user);
    localStorage.setItem('db_users', JSON.stringify(users));
  },
  findUserByEmail: (email: string) => {
    return LocalDB.getUsers().find(u => u.emailOrPhone.toLowerCase() === email.toLowerCase());
  },
  findUserByName: (name: string) => {
    return LocalDB.getUsers().find(u => u.name.toLowerCase() === name.toLowerCase());
  }
};

const AuthPage: React.FC<AuthPageProps> = ({ initialMode = 'signup', onAuthSuccess }) => {
  const dispatch = useAppDispatch();
  const [mode, setMode] = useState<'signup' | 'login'>(initialMode);
  const [formData, setFormData] = useState({
    name: '',
    emailOrPhone: '',
    password: ''
  });
  const [rememberMe, setRememberMe] = useState(false);
  const [status, setStatus] = useState<{ type: 'error' | 'success'; message: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [emailError, setEmailError] = useState('');

  const isSignUp = mode === 'signup';

  const validateEmail = (input: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isPhone = /^\d+$/.test(input);
    if (input.length > 0 && !emailRegex.test(input) && !isPhone) {
      setEmailError('Please enter a valid email or phone number.');
      return false;
    }
    setEmailError('');
    return true;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (name === 'emailOrPhone') validateEmail(value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    if (!formData.emailOrPhone || !formData.password || (isSignUp && !formData.name)) {
      setStatus({ type: 'error', message: 'Please fill in all required fields.' });
      return;
    }

    if (!validateEmail(formData.emailOrPhone)) return;

    setIsLoading(true);

    // Simulate network delay
    setTimeout(() => {
      try {
        if (isSignUp) {
          if (LocalDB.findUserByName(formData.name)) {
            setStatus({ type: 'error', message: 'This username is already taken.' });
            setIsLoading(false);
            return;
          }

          if (LocalDB.findUserByEmail(formData.emailOrPhone)) {
            setStatus({ type: 'error', message: 'This email is already registered.' });
            setIsLoading(false);
            return;
          }

          const newUser: User = {
            id: Date.now().toString(),
            name: formData.name,
            emailOrPhone: formData.emailOrPhone,
            password: formData.password
          };

          LocalDB.saveUser(newUser);
          setStatus({ type: 'success', message: 'Account created! Logging you in...' });
          
          setTimeout(() => {
            // Update storage
            sessionStorage.setItem('exclusive_user', JSON.stringify(newUser));
            // CRITICAL: Update Redux state
            dispatch(setUser(newUser));
            
            if (onAuthSuccess) onAuthSuccess();
          }, 1000);

        } else {
          const existingUser = LocalDB.findUserByEmail(formData.emailOrPhone);

          if (!existingUser) {
            setStatus({ type: 'error', message: 'Account not found. Please register.' });
            setIsLoading(false);
            return;
          }

          if (existingUser.password !== formData.password) {
            setStatus({ type: 'error', message: 'Incorrect password.' });
            setIsLoading(false);
            return;
          }

          setStatus({ type: 'success', message: `Welcome back, ${existingUser.name}!` });
          
          if (rememberMe) {
            localStorage.setItem('exclusive_user', JSON.stringify(existingUser));
          } else {
            sessionStorage.setItem('exclusive_user', JSON.stringify(existingUser));
          }

          // CRITICAL: Update Redux state
          dispatch(setUser(existingUser));

          setTimeout(() => {
             if (onAuthSuccess) onAuthSuccess();
          }, 800);
        }
      } catch (err) {
        setStatus({ type: 'error', message: 'An error occurred.' });
      } finally {
        setIsLoading(false);
      }
    }, 600);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 flex flex-col lg:flex-row items-center gap-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="w-full lg:w-3/5 bg-[#CBE4E8] rounded-sm overflow-hidden flex items-center justify-center p-12 min-h-[500px]">
        <img 
          src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=1000" 
          alt="Shopping" 
          className="w-full h-auto object-contain mix-blend-multiply drop-shadow-xl"
        />
      </div>

      <div className="w-full lg:w-2/5 max-md:mt-10 max-w-md">
        <div className="mb-10">
          <h1 className="text-3xl font-medium tracking-tight mb-4 dark:text-white">
            {isSignUp ? 'Create an account' : 'Log in to Exclusive'}
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400">Enter your details below</p>
        </div>

        {status && (
          <div className={`mb-6 p-4 rounded text-sm font-medium animate-in fade-in duration-300 ${
            status.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {status.message}
          </div>
        )}

        <form className="space-y-8" onSubmit={handleSubmit}>
          {isSignUp && (
            <input 
              name="name"
              type="text" 
              placeholder="Name" 
              value={formData.name}
              onChange={handleInputChange}
              required
              className="w-full bg-transparent border-b border-zinc-300 dark:border-zinc-700 pb-2 focus:outline-none focus:border-black dark:focus:border-white transition-colors dark:text-white"
            />
          )}
          
          <div className="space-y-1">
            <input 
              name="emailOrPhone"
              type="text" 
              placeholder="Email or Phone Number" 
              value={formData.emailOrPhone}
              onChange={handleInputChange}
              required
              className={`w-full bg-transparent border-b ${emailError ? 'border-red-500' : 'border-zinc-300 dark:border-zinc-700'} pb-2 focus:outline-none focus:border-black dark:focus:border-white transition-colors dark:text-white`}
            />
            {emailError && <p className="text-[10px] text-red-500 mt-1">{emailError}</p>}
          </div>

          <input 
            name="password"
            type="password" 
            placeholder="Password" 
            value={formData.password}
            onChange={handleInputChange}
            required
            className="w-full bg-transparent border-b border-zinc-300 dark:border-zinc-700 pb-2 focus:outline-none focus:border-black dark:focus:border-white transition-colors dark:text-white"
          />

          {!isSignUp && (
            <div className="flex items-center gap-2">
              <input 
                id="remember"
                type="checkbox" 
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-zinc-300 text-[#DB4444] focus:ring-[#DB4444] cursor-pointer"
              />
              <label htmlFor="remember" className="text-sm text-zinc-600 dark:text-zinc-400 cursor-pointer">Remember Me</label>
            </div>
          )}

          <div className="space-y-4">
            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#DB4444] text-white py-4 rounded font-medium hover:bg-[#b63939] transition-colors flex items-center justify-center gap-2 shadow-lg active:scale-[0.98] disabled:opacity-50"
            >
              {isLoading && <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
              {isSignUp ? 'Create Account' : 'Log In'}
            </button>
            
            <div className="text-center pt-4">
              <span className="text-zinc-500">{isSignUp ? 'Already have account? ' : "Don't have an account? "}</span>
              <button 
                type="button"
                onClick={() => {
                  setMode(isSignUp ? 'login' : 'signup');
                  setStatus(null);
                }}
                className="text-zinc-700 dark:text-zinc-300 font-medium underline underline-offset-4 hover:text-[#DB4444]"
              >
                {isSignUp ? 'Log in' : 'Sign Up'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AuthPage;
