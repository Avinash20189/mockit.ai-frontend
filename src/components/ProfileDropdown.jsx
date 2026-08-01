import React from 'react';
import {
  UserCircle2,
  Mail,
  Settings,
  Bell,
  ShieldCheck,
  LifeBuoy,
  Info,
  ChevronRight,
  LogOut
} from 'lucide-react';

export default function ProfileDropdown({ isOpen, openProfileSection, onSignOut, user }) {
  if (!isOpen) return null;

  return (
    <div
      className="profile-dropdown open"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="pd-user-mini">
        <div className="pd-avatar">{user?.initials || 'JS'}</div>
        <div>
          <div className="pd-name">{user?.name || 'Jordan Smith'}</div>
          <div className="pd-email-mini">{user?.email || 'jordan@mockit.ai'}</div>
        </div>
      </div>
      <div className="pd-divider"></div>
      <div className="pd-menu">
        <button className="pd-item" onClick={() => openProfileSection('account')}>
          <UserCircle2 className="w-4 h-4" />
          <span>Account</span>
          <ChevronRight className="pd-arrow" />
        </button>
        <button className="pd-item" onClick={() => openProfileSection('email')}>
          <Mail className="w-4 h-4" />
          <span>Email</span>
          <ChevronRight className="pd-arrow" />
        </button>
        <button className="pd-item" onClick={() => openProfileSection('settings')}>
          <Settings className="w-4 h-4" />
          <span>Settings</span>
          <ChevronRight className="pd-arrow" />
        </button>
        <button className="pd-item" onClick={() => openProfileSection('notifications')}>
          <Bell className="w-4 h-4" />
          <span>Notifications</span>
          <span className="pd-badge">3</span>
          <ChevronRight className="pd-arrow" />
        </button>
        <button className="pd-item" onClick={() => openProfileSection('security')}>
          <ShieldCheck className="w-4 h-4" />
          <span>Privacy &amp; Security</span>
          <ChevronRight className="pd-arrow" />
        </button>
      </div>
      <div className="pd-divider"></div>
      <div className="pd-menu">
        <button className="pd-item" onClick={() => openProfileSection('help')}>
          <LifeBuoy className="w-4 h-4" />
          <span>Help &amp; Support</span>
          <ChevronRight className="pd-arrow" />
        </button>
        <button className="pd-item" onClick={() => openProfileSection('about')}>
          <Info className="w-4 h-4" />
          <span>About MockIt AI</span>
          <ChevronRight className="pd-arrow" />
        </button>
      </div>
      <div className="pd-divider"></div>
      <button className="pd-item pd-signout" onClick={onSignOut}>
        <LogOut className="w-4 h-4" />
        <span>Sign Out</span>
      </button>
    </div>
  );
}
