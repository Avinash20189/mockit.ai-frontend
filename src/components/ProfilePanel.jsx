import React, { useState } from 'react';
import {
  ArrowLeft,
  X,
  Camera,
  Crown,
  Save,
  Mail,
  Send,
  Settings,
  Bell,
  ShieldCheck,
  LifeBuoy,
  Info,
  KeyRound,
  Trash2,
  Sparkles,
  ExternalLink,
  MessageSquare
} from 'lucide-react';

export default function ProfilePanel({
  isOpen,
  activeSection,
  closePanel,
  theme,
  toggleTheme,
  user,
  setUser,
  showToast
}) {
  const [fullname, setFullname] = useState(user?.name || 'Jordan Smith');
  const [username, setUsername] = useState(user?.username || 'jordan_smith');
  const [newEmail, setNewEmail] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [difficulty, setDifficulty] = useState('Medium');
  const [questionCount, setQuestionCount] = useState(10);
  const [autoCards, setAutoCards] = useState(true);
  const [showTimer, setShowTimer] = useState(true);
  const [soundEffects, setSoundEffects] = useState(false);

  if (!isOpen) return null;

  const handleSaveAccount = (e) => {
    e.preventDefault();
    setUser((prev) => ({
      ...prev,
      name: fullname,
      username: username,
      initials: fullname
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    }));
    showToast('Account details updated successfully!', 'success');
  };

  const handleEmailVerification = (e) => {
    e.preventDefault();
    if (!newEmail) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    showToast('Verification link sent to ' + newEmail, 'success');
    setNewEmail('');
    setConfirmPass('');
  };

  const sectionTitles = {
    account: 'Account Details',
    email: 'Email Address',
    settings: 'Preferences',
    notifications: 'Notifications',
    security: 'Privacy & Security',
    help: 'Help & Support',
    about: 'About MockIt AI'
  };

  return (
    <>
      <div className="profile-panel-backdrop open" onClick={closePanel}></div>
      <aside className="profile-panel open">
        <div className="pp-header">
          <div className="pp-header-left">
            <button className="pp-back-btn" onClick={closePanel}>
              <ArrowLeft className="w-4 h-4" />
            </button>
            <h2 className="pp-title">{sectionTitles[activeSection] || 'Profile'}</h2>
          </div>
          <button className="pp-close" onClick={closePanel}>
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="pp-body">
          {/* ── ACCOUNT ── */}
          {activeSection === 'account' && (
            <div className="pp-section">
              <div className="pp-avatar-wrap">
                <div className="pp-big-avatar">{user?.initials || 'JS'}</div>
                <button
                  type="button"
                  className="pp-change-photo"
                  onClick={() => showToast('Avatar upload available in Pro plan!', 'info')}
                >
                  <Camera className="w-3.5 h-3.5" /> Change Photo
                </button>
              </div>

              <div className="pp-field-group">
                <div className="pp-field-label">Full Name</div>
                <input
                  className="pp-input"
                  type="text"
                  value={fullname}
                  onChange={(e) => setFullname(e.target.value)}
                />
              </div>

              <div className="pp-field-group">
                <div className="pp-field-label">Username</div>
                <div className="pp-input-with-prefix">
                  <span className="pp-prefix">@</span>
                  <input
                    className="pp-input"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
              </div>

              <div className="pp-field-group">
                <div className="pp-field-label">Email Address</div>
                <input className="pp-input" type="email" value={user?.email || 'jordan@mockit.ai'} disabled />
                <p className="pp-field-hint">Manage email address in the Email section.</p>
              </div>

              <div className="pp-field-group">
                <div className="pp-field-label">Plan</div>
                <div className="pp-plan-badge">
                  <Crown className="w-4 h-4" /> MockIt Pro
                </div>
              </div>

              <div className="pp-stat-row">
                <div className="pp-stat">
                  <div className="pp-stat-val">14</div>
                  <div className="pp-stat-key">Quizzes</div>
                </div>
                <div className="pp-stat">
                  <div className="pp-stat-val">142</div>
                  <div className="pp-stat-key">Cards</div>
                </div>
                <div className="pp-stat">
                  <div className="pp-stat-val">7</div>
                  <div className="pp-stat-key">Day Streak</div>
                </div>
              </div>

              <button className="btn btn-primary btn-full" onClick={handleSaveAccount}>
                <Save className="w-4 h-4" /> Save Changes
              </button>
            </div>
          )}

          {/* ── EMAIL ── */}
          {activeSection === 'email' && (
            <div className="pp-section">
              <div className="pp-section-icon pps-icon-primary">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="pp-section-title">Email Address</h3>
              <p className="pp-section-desc">
                Your registered account email. A confirmation email will be sent before changes apply.
              </p>
              <form onSubmit={handleEmailVerification} style={{ marginTop: '24px' }}>
                <div className="pp-field-group">
                  <div className="pp-field-label">Current Email</div>
                  <input className="pp-input" type="email" value={user?.email || 'jordan@mockit.ai'} disabled />
                </div>
                <div className="pp-field-group">
                  <div className="pp-field-label">New Email Address</div>
                  <input
                    className="pp-input"
                    type="email"
                    placeholder="new@example.com"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                  />
                </div>
                <div className="pp-field-group">
                  <div className="pp-field-label">Confirm Password</div>
                  <input
                    className="pp-input"
                    type="password"
                    placeholder="••••••••"
                    value={confirmPass}
                    onChange={(e) => setConfirmPass(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn btn-primary btn-full">
                  <Send className="w-4 h-4" /> Send Verification
                </button>
              </form>
            </div>
          )}

          {/* ── SETTINGS ── */}
          {activeSection === 'settings' && (
            <div className="pp-section">
              <div className="pp-section-icon pps-icon-secondary">
                <Settings className="w-6 h-6" />
              </div>
              <h3 className="pp-section-title">Preferences</h3>
              <p className="pp-section-desc">Customise your study environment and AI generator defaults.</p>

              <div className="pp-toggle-row">
                <div>
                  <div className="pp-toggle-label">Dark Mode</div>
                  <div className="pp-toggle-desc">Use high-contrast dark theme</div>
                </div>
                <label className="pp-toggle">
                  <input type="checkbox" checked={theme === 'dark'} onChange={toggleTheme} />
                  <span className="pp-toggle-track">
                    <span className="pp-toggle-thumb"></span>
                  </span>
                </label>
              </div>

              <div className="pp-toggle-row">
                <div>
                  <div className="pp-toggle-label">Auto-generate Flashcards</div>
                  <div className="pp-toggle-desc">Create flashcards after every quiz</div>
                </div>
                <label className="pp-toggle">
                  <input type="checkbox" checked={autoCards} onChange={(e) => setAutoCards(e.target.checked)} />
                  <span className="pp-toggle-track">
                    <span className="pp-toggle-thumb"></span>
                  </span>
                </label>
              </div>

              <div className="pp-toggle-row">
                <div>
                  <div className="pp-toggle-label">Show Timer</div>
                  <div className="pp-toggle-desc">Display countdown during quiz</div>
                </div>
                <label className="pp-toggle">
                  <input type="checkbox" checked={showTimer} onChange={(e) => setShowTimer(e.target.checked)} />
                  <span className="pp-toggle-track">
                    <span className="pp-toggle-thumb"></span>
                  </span>
                </label>
              </div>

              <div className="pp-toggle-row">
                <div>
                  <div className="pp-toggle-label">Sound Effects</div>
                  <div className="pp-toggle-desc">Audio cues on correct answers</div>
                </div>
                <label className="pp-toggle">
                  <input type="checkbox" checked={soundEffects} onChange={(e) => setSoundEffects(e.target.checked)} />
                  <span className="pp-toggle-track">
                    <span className="pp-toggle-thumb"></span>
                  </span>
                </label>
              </div>

              <div className="pp-field-group" style={{ marginTop: '20px' }}>
                <div className="pp-field-label">Default Difficulty</div>
                <select
                  className="pp-select"
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                  <option value="Adaptive">Adaptive AI</option>
                </select>
              </div>

              <div className="pp-field-group">
                <div className="pp-field-label">Default Question Count</div>
                <select
                  className="pp-select"
                  value={questionCount}
                  onChange={(e) => setQuestionCount(Number(e.target.value))}
                >
                  <option value={5}>5 Questions</option>
                  <option value={10}>10 Questions</option>
                  <option value={15}>15 Questions</option>
                </select>
              </div>

              <button
                className="btn btn-primary btn-full"
                onClick={() => showToast('Preferences saved!', 'success')}
              >
                <Save className="w-4 h-4" /> Save Settings
              </button>
            </div>
          )}

          {/* ── NOTIFICATIONS ── */}
          {activeSection === 'notifications' && (
            <div className="pp-section">
              <div className="pp-section-icon pps-icon-warning">
                <Bell className="w-6 h-6" />
              </div>
              <h3 className="pp-section-title">Notifications</h3>
              <p className="pp-section-desc">Recent activity and system announcements.</p>
              <div className="pp-notif-list">
                <div className="pp-notif-item unread">
                  <div className="pp-notif-dot"></div>
                  <div>
                    <div className="pp-notif-title">Weekly AI Quiz Report is ready</div>
                    <div className="pp-notif-time">10 minutes ago</div>
                  </div>
                </div>
                <div className="pp-notif-item unread">
                  <div className="pp-notif-dot"></div>
                  <div>
                    <div className="pp-notif-title">7-Day Study Streak achieved! 🔥</div>
                    <div className="pp-notif-time">2 hours ago</div>
                  </div>
                </div>
                <div className="pp-notif-item">
                  <div className="pp-notif-dot"></div>
                  <div>
                    <div className="pp-notif-title">PDF Extraction engine updated to v2.4</div>
                    <div className="pp-notif-time">Yesterday</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── SECURITY ── */}
          {activeSection === 'security' && (
            <div className="pp-section">
              <div className="pp-section-icon pps-icon-success">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="pp-section-title">Privacy &amp; Security</h3>
              <p className="pp-section-desc">Manage authentication methods, sessions, and data privacy.</p>
              <div className="pp-security-badge" style={{ marginTop: '16px' }}>
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> Two-Factor Auth Enabled
              </div>
              <button
                className="pp-danger-btn"
                onClick={() => showToast('Password reset link sent to your email', 'info')}
              >
                <KeyRound className="w-4 h-4" /> Change Password
              </button>
              <button
                className="pp-danger-btn pp-danger-red"
                onClick={() => showToast('All active sessions signed out.', 'warning')}
              >
                <Trash2 className="w-4 h-4" /> Terminate All Other Sessions
              </button>
            </div>
          )}

          {/* ── HELP ── */}
          {activeSection === 'help' && (
            <div className="pp-section">
              <div className="pp-section-icon pps-icon-accent">
                <LifeBuoy className="w-6 h-6" />
              </div>
              <h3 className="pp-section-title">Help &amp; Support</h3>
              <p className="pp-section-desc">Got questions? We're here to help you master your subjects.</p>
              <div className="pp-faq-list">
                <details className="pp-faq">
                  <summary>How does file extraction work?</summary>
                  <p>
                    MockIt AI parses your uploaded text or PDF documents client-side using PDF.js and sends structured text tokens to our AI model to synthesize customized multiple-choice quiz questions and flashcards.
                  </p>
                </details>
                <details className="pp-faq">
                  <summary>Can I export my study decks?</summary>
                  <p>
                    Yes! You can review generated flashcards anytime in the Flashcards tab or export sessions for offline revision.
                  </p>
                </details>
              </div>
            </div>
          )}

          {/* ── ABOUT ── */}
          {activeSection === 'about' && (
            <div className="pp-section">
              <div className="pp-about-logo">
                <div className="logo-icon">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div className="pp-about-name">MockIt AI</div>
                <div className="pp-about-ver">v2.5.0 (React + Vite)</div>
              </div>
              <p className="pp-about-desc">
                Transform class notes, research PDFs, and images into interactive mastery quizzes and study flashcards powered by AI.
              </p>
              <div className="pp-about-tech">
                <span className="pp-tech-badge">React 18</span>
                <span className="pp-tech-badge">Vite</span>
                <span className="pp-tech-badge">FastAPI</span>
                <span className="pp-tech-badge">PDF.js</span>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
