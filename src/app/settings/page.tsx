'use client';

import { useState, useEffect } from 'react';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/context/AuthContext';
import AppLayout from '@/components/AppLayout';
import { Settings, Globe, Bell, Mail, Check, Loader2, AlertCircle } from 'lucide-react';

const timezones = [
    'America/New_York',
    'America/Chicago',
    'America/Denver',
    'America/Los_Angeles',
    'America/Toronto',
    'Europe/London',
    'Europe/Paris',
    'Europe/Berlin',
    'Asia/Tokyo',
    'Asia/Shanghai',
    'Asia/Kolkata',
    'Australia/Sydney',
    'Pacific/Auckland',
];

export default function SettingsPage() {
    const { user, userData } = useAuth();
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    const [timezone, setTimezone] = useState('');
    const [reminderDays, setReminderDays] = useState(3);

    useEffect(() => {
        if (userData) {
            setTimezone(userData.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone);
            setReminderDays(userData.defaultReminderDays || 3);
        }
    }, [userData]);

    const handleSave = async () => {
        if (!user) return;

        setSaving(true);
        setSaved(false);

        try {
            await updateDoc(doc(db, 'users', user.uid), {
                timezone,
                defaultReminderDays: reminderDays,
            });
            setSaved(true);
            setTimeout(() => setSaved(false), 2000);
        } catch (err) {
            console.error(err);
        } finally {
            setSaving(false);
        }
    };

    const gmailConnected = !!userData?.gmailRefreshToken;

    return (
        <AppLayout>
            <div className="max-w-2xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold mb-1">Settings</h1>
                    <p className="text-foreground-muted">Manage your preferences</p>
                </div>

                {/* Gmail Connection */}
                <div className="glass-card p-6 mb-6">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-lg bg-accent-primary/20 flex items-center justify-center">
                            <Mail className="w-5 h-5 text-accent-primary" />
                        </div>
                        <div>
                            <h2 className="font-semibold">Gmail Connection</h2>
                            <p className="text-sm text-foreground-muted">
                                Connect Gmail to automatically detect subscriptions
                            </p>
                        </div>
                    </div>

                    {gmailConnected ? (
                        <div className="flex items-center justify-between p-4 rounded-lg bg-accent-success/10 border border-accent-success/20">
                            <div className="flex items-center gap-3">
                                <Check className="w-5 h-5 text-accent-success" />
                                <span className="text-accent-success">Gmail connected</span>
                            </div>
                            <button className="text-sm text-foreground-muted hover:text-foreground">
                                Disconnect
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center justify-between p-4 rounded-lg bg-accent-warning/10 border border-accent-warning/20">
                            <div className="flex items-center gap-3">
                                <AlertCircle className="w-5 h-5 text-accent-warning" />
                                <span className="text-foreground-muted">Gmail not connected</span>
                            </div>
                            <button className="btn btn-primary text-sm py-2">
                                Connect Gmail
                            </button>
                        </div>
                    )}

                    <p className="text-xs text-foreground-muted mt-4">
                        We only request read-only access to detect subscription emails. We never store your email content.
                    </p>
                </div>

                {/* Preferences */}
                <div className="glass-card p-6 space-y-6">
                    <div className="flex items-center gap-3 mb-2">
                        <Settings className="w-5 h-5 text-foreground-muted" />
                        <h2 className="font-semibold">Preferences</h2>
                    </div>

                    {/* Timezone */}
                    <div>
                        <label className="flex items-center gap-2 text-sm font-medium mb-2">
                            <Globe className="w-4 h-4 text-foreground-muted" />
                            Timezone
                        </label>
                        <select
                            value={timezone}
                            onChange={(e) => setTimezone(e.target.value)}
                            className="input"
                        >
                            {timezones.map((tz) => (
                                <option key={tz} value={tz}>{tz}</option>
                            ))}
                        </select>
                        <p className="text-xs text-foreground-muted mt-1">
                            Reminders will be sent based on this timezone
                        </p>
                    </div>

                    {/* Default Reminder */}
                    <div>
                        <label className="flex items-center gap-2 text-sm font-medium mb-2">
                            <Bell className="w-4 h-4 text-foreground-muted" />
                            Default Reminder
                        </label>
                        <select
                            value={reminderDays}
                            onChange={(e) => setReminderDays(parseInt(e.target.value))}
                            className="input"
                        >
                            <option value={1}>1 day before renewal</option>
                            <option value={3}>3 days before renewal</option>
                            <option value={5}>5 days before renewal</option>
                            <option value={7}>1 week before renewal</option>
                            <option value={14}>2 weeks before renewal</option>
                        </select>
                        <p className="text-xs text-foreground-muted mt-1">
                            This applies to new subscriptions by default
                        </p>
                    </div>

                    <button
                        onClick={handleSave}
                        disabled={saving}
                        className="btn btn-primary"
                    >
                        {saving ? (
                            <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                Saving...
                            </>
                        ) : saved ? (
                            <>
                                <Check className="w-4 h-4" />
                                Saved!
                            </>
                        ) : (
                            'Save Changes'
                        )}
                    </button>
                </div>

                {/* Account */}
                <div className="glass-card p-6 mt-6">
                    <h2 className="font-semibold mb-4">Account</h2>
                    <div className="flex items-center justify-between p-4 rounded-lg bg-glass-bg">
                        <div>
                            <p className="text-sm text-foreground-muted">Signed in as</p>
                            <p className="font-medium">{userData?.email}</p>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
