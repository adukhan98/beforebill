// TypeScript types for BeforeBill

export type BillingCycle = 'monthly' | 'yearly' | 'weekly' | 'quarterly' | 'trial' | 'one-time';

export type SubscriptionStatus = 'active' | 'canceled' | 'paused';

export type SubscriptionSource = 'gmail' | 'manual';

export interface User {
    id: string;
    email: string;
    timezone: string;
    defaultReminderDays: number;
    gmailRefreshToken?: string;
    gmailLastScan?: Date;
    createdAt: Date;
}

export interface Subscription {
    id: string;
    userId: string;
    serviceName: string;
    amount: number;
    currency: string;
    billingCycle: BillingCycle;
    renewalDate: Date;
    cancelUrl?: string;
    reminderDays: number;
    status: SubscriptionStatus;
    confidenceScore?: number;
    sourceEmailId?: string;
    source: SubscriptionSource;
    confirmed: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface SubscriptionFormData {
    serviceName: string;
    amount: string;
    currency: string;
    billingCycle: BillingCycle;
    renewalDate: string;
    cancelUrl?: string;
    reminderDays: number;
}
