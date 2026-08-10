import React, { useState } from 'react';
import { Sparkles, Mail, Lock, User, Eye, EyeOff, ArrowRight } from 'lucide-react';

export default function Auth({ onLogin, showToast }) {
  const [tab, setTab] = useState('signin'); // 'signin' | 'signup' | 'forgot'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullname, setFullname] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);

  const calculateStrength = (val) => {
    let score = 0;
    if (val.length >= 6) score += 25;
    if (val.length >= 10) score += 25;
    if (/[A-Z]/.test(val)) score += 25;
    if (/[0-9!@#$%^&*]/.test(val)) score += 25;
    return score;
  };

  const handlePasswordChange = (e) => {
    const val = e.target.value;
    setPassword(val);
    setPasswordStrength(calculateStrength(val));
  };

  const handleSubmit = async (e) =>  {
    e.preventDefault();
    if (!email) {
      showToast('Please enter your email address.', 'error');
      return;
    }

   if (tab === 'signin') {
  if (!password) {
    showToast('Please enter your password.', 'error');
    return;
  }

  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/auth/signin`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      showToast(data.detail || 'Invalid email or password.', 'error');
      return;
    }

    const userData = {
      id: data.user.id,
      name: data.user.full_name,
      email: data.user.email,
      username: data.user.email.split('@')[0],
      initials: (data.user.full_name || 'User')
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2),
      access_token: data.access_token,
    };

    onLogin(userData);
    showToast('Welcome back to MockIt AI!', 'success');

  } catch (error) {
    console.error('Sign in error:', error);
    showToast('Unable to connect to the backend.', 'error');
  }
} else if (tab === 'signup') {
  if (!fullname) {
    showToast('Please enter your full name.', 'error');
    return;
  }

  if (password.length < 6) {
    showToast('Password must be at least 6 characters.', 'error');
    return;
  }

  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/auth/signup`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
          full_name: fullname,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      showToast(data.detail || 'Unable to create account.', 'error');
      return;
    }

    const userData = {
      id: data.user.id,
      name: data.user.full_name,
      email: data.user.email,
      username: data.user.email.split('@')[0],
      initials: (data.user.full_name || 'User')
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2),
      access_token: data.access_token || data.session,
    };

    onLogin(userData);

    showToast('Account created successfully!', 'success');

  } catch (error) {
    console.error('Sign up error:', error);
    showToast('Unable to connect to the backend.', 'error');
  }
    } else if (tab === 'forgot') {
      showToast('Password reset link sent to ' + email, 'info');
      setTab('signin');
    }
  };

  const getStrengthColor = () => {
    if (passwordStrength <= 25) return 'var(--danger)';
    if (passwordStrength <= 50) return 'var(--warning)';
    if (passwordStrength <= 75) return 'var(--accent)';
    return 'var(--success)';
  };

  const getStrengthLabel = () => {
    if (passwordStrength <= 25) return 'Weak password';
    if (passwordStrength <= 50) return 'Fair password';
    if (passwordStrength <= 75) return 'Good password';
    return 'Strong password!';
  };

  return (
    <div className="auth-page-wrap page">
      <div className="auth-brand">
        <div className="logo-icon">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <div className="logo-text">
          MockIt <span className="gradient-text">AI</span>
          <span className="logo-badge">PRO</span>
        </div>
      </div>
      <p className="auth-tagline">Transform your study notes into interactive mastery quizzes</p>

      <div className="auth-card">
        <div className="auth-tabs">
          <button
            className={`auth-tab ${tab === 'signin' ? 'active' : ''}`}
            onClick={() => setTab('signin')}
          >
            Sign In
          </button>
          <button
            className={`auth-tab ${tab === 'signup' ? 'active' : ''}`}
            onClick={() => setTab('signup')}
          >
            Create Account
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {tab === 'signup' && (
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <div className="input-icon-wrap">
                <User className="w-4 h-4 text-slate-400" />
                <input
                  className="form-input"
                  type="text"
                  placeholder="Jordan Smith"
                  value={fullname}
                  onChange={(e) => setFullname(e.target.value)}
                />
              </div>
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div className="input-icon-wrap">
              <Mail className="w-4 h-4 text-slate-400" />
              <input
                className="form-input"
                type="email"
                placeholder="jordan@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {tab !== 'forgot' && (
            <div className="form-group">
              <div className="form-label-row">
                <label className="form-label">Password</label>
                {tab === 'signin' && (
                  <button
                    type="button"
                    className="link-btn"
                    onClick={() => setTab('forgot')}
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="input-icon-wrap">
                <Lock className="w-4 h-4 text-slate-400" />
                <input
                  className="form-input"
                  type={showPass ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={handlePasswordChange}
                />
                <button
                  type="button"
                  className="eye-btn"
                  onClick={() => setShowPass(!showPass)}
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {tab === 'signup' && password.length > 0 && (
                <div className="strength-bar-wrap">
                  <div className="strength-bar">
                    <div
                      className="strength-fill"
                      style={{
                        width: `${passwordStrength}%`,
                        background: getStrengthColor()
                      }}
                    ></div>
                  </div>
                  <div className="strength-label">{getStrengthLabel()}</div>
                </div>
              )}
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-full">
            <span>
              {tab === 'signin'
                ? 'Sign In to Studio'
                : tab === 'signup'
                ? 'Create Free Account'
                : 'Send Reset Link'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="divider">
          <span>or continue with</span>
        </div>

        <div className="social-row">
          <button
            type="button"
            className="social-btn"
            onClick={() => {
              showToast('Google login simulated successfully!', 'success');
              onLogin({
                name: 'Jordan Smith',
                email: 'jordan@gmail.com',
                username: 'jordan_smith',
                initials: 'JS'
              });
            }}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
            </svg>
            Google
          </button>
          <button
            type="button"
            className="social-btn"
            onClick={() => {
              showToast('GitHub login simulated successfully!', 'success');
              onLogin({
                name: 'Jordan Smith',
                email: 'jordan@github.com',
                username: 'jordan_smith',
                initials: 'JS'
              });
            }}
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            GitHub
          </button>
        </div>
      </div>
    </div>
  );
}
