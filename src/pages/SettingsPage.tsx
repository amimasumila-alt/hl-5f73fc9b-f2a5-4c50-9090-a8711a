import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Bell, Shield, CreditCard, Camera, Check } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { plans } from '../data/seeds';

type SettingsTab = 'profile' | 'plan' | 'notifications' | 'security';

const tabs: { id: SettingsTab; label: string; icon: typeof User }[] = [
  { id: 'profile',       label: 'Profile',       icon: User },
  { id: 'plan',          label: 'Membership',     icon: CreditCard },
  { id: 'notifications', label: 'Notifications',  icon: Bell },
  { id: 'security',      label: 'Security',       icon: Shield },
];

function ProfileTab() {
  const [name, setName]   = useState('Ikbal Malik');
  const [email, setEmail] = useState('ikbal@iktajgroup.com');
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    await new Promise(r => setTimeout(r, 800));
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-display font-bold text-[#E8E6E3] text-lg mb-1">Profile Settings</h2>
        <p className="text-sm text-[#3A3A4A] font-mono">Manage your personal information and avatar</p>
      </div>

      {/* Avatar */}
      <div className="flex items-center gap-6">
        <div className="relative">
          <div className="w-20 h-20 rounded-full border-2 border-[rgba(197,162,62,0.3)] bg-[rgba(197,162,62,0.08)] flex items-center justify-center">
            <User size={32} className="text-[#C5A23E]" />
          </div>
          <button
            className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[#C5A23E] flex items-center justify-center hover:bg-[#D4B96A] transition-colors"
            aria-label="Change avatar"
          >
            <Camera size={12} className="text-black" />
          </button>
        </div>
        <div>
          <p className="text-sm font-medium text-[#E8E6E3]">Profile Photo</p>
          <p className="text-xs text-[#3A3A4A] font-mono mt-1">JPG, PNG up to 5MB</p>
          <button className="text-xs text-[#C5A23E] hover:text-[#D4B96A] mt-2 transition-colors">
            Upload new photo
          </button>
        </div>
      </div>

      {/* Form */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Full Name"
          value={name}
          onChange={e => setName(e.target.value)}
          icon={<User size={15} />}
        />
        <Input
          label="Email Address"
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <Input
          label="Location"
          placeholder="City, Country"
          defaultValue="Dubai, UAE"
        />
        <Input
          label="Trading Experience"
          placeholder="e.g. 5 years"
          defaultValue="12+ years"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-[#6B6B7B] uppercase tracking-[0.15em] mb-1.5">
          Bio
        </label>
        <textarea
          className="w-full bg-[#0A0A12] border border-[#1F1F2E] rounded-md px-4 py-3 text-[#E8E6E3] placeholder-[#3A3A4A] text-sm focus:outline-none focus:border-[rgba(197,162,62,0.50)] transition-all duration-200 resize-none"
          rows={3}
          placeholder="Tell us about your trading journey..."
          defaultValue="Founder of IKTAJ GROUP. 12+ years trading Forex, Equities, Crypto, and Commodities."
        />
      </div>

      <div className="flex items-center gap-3">
        <Button variant="gold" onClick={handleSave} icon={saved ? <Check size={15} /> : undefined}>
          {saved ? 'Saved!' : 'Save Changes'}
        </Button>
        <Button variant="muted">Cancel</Button>
      </div>
    </div>
  );
}

function PlanTab() {
  const currentPlan = plans[1]; // Strategist

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-display font-bold text-[#E8E6E3] text-lg mb-1">Membership</h2>
        <p className="text-sm text-[#3A3A4A] font-mono">Your current plan and billing information</p>
      </div>

      {/* Current plan */}
      <div className="rounded-xl border border-[rgba(197,162,62,0.25)] bg-[rgba(197,162,62,0.04)] p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#3A3A4A] font-mono mb-1">Active Plan</div>
            <div className="font-display font-bold text-2xl text-[#C5A23E]">{currentPlan.name}</div>
          </div>
          <Badge variant="gold" pulse>Active</Badge>
        </div>
        <div className="font-mono text-sm text-[#6B6B7B] mb-4">
          ${(currentPlan.price_cents / 100).toFixed(0)}/month · Renews Feb 15, 2025
        </div>
        <ul className="flex flex-col gap-2 mb-6">
          {currentPlan.features.map(f => (
            <li key={f} className="flex items-center gap-2 text-sm text-[#6B6B7B]">
              <Check size={13} className="text-[#C5A23E]" />
              {f}
            </li>
          ))}
        </ul>
        <div className="flex gap-3">
          <Button variant="outline" size="sm">Manage Billing</Button>
          <Button variant="danger" size="sm">Cancel Plan</Button>
        </div>
      </div>

      {/* Upgrade option */}
      <div className="rounded-xl border border-[#1F1F2E] bg-[#111118] p-6">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="font-display font-bold text-[#E8E6E3]">Architect (VIP)</div>
            <div className="text-xs text-[#3A3A4A] font-mono mt-0.5">$247/month · Invite-only access</div>
          </div>
          <Button variant="gold" size="sm">Apply</Button>
        </div>
        <ul className="flex flex-col gap-1.5">
          {plans[2].features.slice(0, 4).map(f => (
            <li key={f} className="flex items-center gap-2 text-xs text-[#3A3A4A]">
              <Check size={11} className="text-[#C5A23E] opacity-60" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function NotificationsTab() {
  const [prefs, setPrefs] = useState({
    newSignal:   true,
    signalUpdate: true,
    analysis:    true,
    marketing:   false,
    weekly:      true,
  });

  const togglePref = (key: keyof typeof prefs) => {
    setPrefs(p => ({ ...p, [key]: !p[key] }));
  };

  const items: { key: keyof typeof prefs; label: string; desc: string }[] = [
    { key: 'newSignal',    label: 'New Signals',           desc: 'Instant alert when a new signal is posted' },
    { key: 'signalUpdate', label: 'Signal Updates',         desc: 'Notify when a signal hits TP or SL' },
    { key: 'analysis',    label: 'Market Analysis',         desc: 'New analysis reports from Ikbal' },
    { key: 'weekly',      label: 'Weekly Digest',           desc: 'Weekly performance summary email' },
    { key: 'marketing',   label: 'Promotions & Offers',    desc: 'Platform news, offers, and events' },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-display font-bold text-[#E8E6E3] text-lg mb-1">Notification Preferences</h2>
        <p className="text-sm text-[#3A3A4A] font-mono">Control what you hear about and when</p>
      </div>
      <div className="flex flex-col gap-3">
        {items.map(item => (
          <div
            key={item.key}
            className="flex items-center justify-between p-4 rounded-lg border border-[#1F1F2E] bg-[#111118]"
          >
            <div>
              <div className="font-medium text-sm text-[#E8E6E3]">{item.label}</div>
              <div className="text-xs text-[#3A3A4A] font-mono mt-0.5">{item.desc}</div>
            </div>
            <button
              role="switch"
              aria-checked={prefs[item.key]}
              onClick={() => togglePref(item.key)}
              className={`relative w-10 h-5 rounded-full transition-all duration-200 flex-shrink-0 ${
                prefs[item.key] ? 'bg-[#C5A23E]' : 'bg-[#1F1F2E]'
              }`}
            >
              <span
                className="absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all duration-200"
                style={{ left: prefs[item.key] ? '22px' : '2px' }}
              />
            </button>
          </div>
        ))}
      </div>
      <Button variant="gold" className="self-start">Save Preferences</Button>
    </div>
  );
}

function SecurityTab() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-display font-bold text-[#E8E6E3] text-lg mb-1">Security</h2>
        <p className="text-sm text-[#3A3A4A] font-mono">Manage your password and account security</p>
      </div>

      <div className="rounded-xl border border-[#1F1F2E] bg-[#111118] p-6 flex flex-col gap-4">
        <h3 className="font-display font-semibold text-[#E8E6E3]">Change Password</h3>
        <Input label="Current Password" type="password" placeholder="••••••••" />
        <Input label="New Password" type="password" placeholder="••••••••" />
        <Input label="Confirm New Password" type="password" placeholder="••••••••" />
        <Button variant="outline" className="self-start">Update Password</Button>
      </div>

      <div className="rounded-xl border border-[#1F1F2E] bg-[#111118] p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-display font-semibold text-[#E8E6E3] mb-1">Two-Factor Authentication</h3>
            <p className="text-xs text-[#3A3A4A] font-mono">Add an extra layer of security to your account</p>
          </div>
          <Badge variant="muted">Disabled</Badge>
        </div>
        <Button variant="outline" size="sm">Enable 2FA</Button>
      </div>

      <div className="rounded-xl border border-[#FF0A3E]/20 bg-[#FF0A3E]/5 p-6">
        <h3 className="font-display font-semibold text-[#FF0A3E] mb-2">Danger Zone</h3>
        <p className="text-xs text-[#6B6B7B] font-mono mb-4">
          Permanently delete your account and all associated data. This cannot be undone.
        </p>
        <Button variant="danger" size="sm">Delete Account</Button>
      </div>
    </div>
  );
}

export const SettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SettingsTab>('profile');

  const tabContent: Record<SettingsTab, React.ReactNode> = {
    profile:       <ProfileTab />,
    plan:          <PlanTab />,
    notifications: <NotificationsTab />,
    security:      <SecurityTab />,
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="border-b border-[#1F1F2E] bg-[#0A0A12] px-6 py-3">
        <p className="text-xs text-[#3A3A4A] font-mono">Manage your account, membership, and preferences</p>
      </div>

      <div className="flex flex-col md:flex-row">
        {/* Tab sidebar */}
        <div className="md:w-56 border-b md:border-b-0 md:border-r border-[#1F1F2E] bg-[#0A0A12] md:min-h-screen">
          <nav className="p-3" aria-label="Settings navigation">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 mb-1 ${
                  activeTab === tab.id
                    ? 'bg-[rgba(197,162,62,0.10)] text-[#C5A23E] border border-[rgba(197,162,62,0.20)]'
                    : 'text-[#6B6B7B] hover:bg-[#1A1A25] hover:text-[#E8E6E3]'
                }`}
                aria-current={activeTab === tab.id ? 'page' : undefined}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab content */}
        <div className="flex-1 p-6 md:p-8">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {tabContent[activeTab]}
          </motion.div>
        </div>
      </div>
    </div>
  );
};
