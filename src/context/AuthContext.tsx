'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import {
    User as FirebaseUser,
    onAuthStateChanged,
    signInWithEmailLink,
    sendSignInLinkToEmail,
    isSignInWithEmailLink,
    signOut as firebaseSignOut
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { User } from '@/types';

interface AuthContextType {
    user: FirebaseUser | null;
    userData: User | null;
    loading: boolean;
    sendMagicLink: (email: string) => Promise<void>;
    completeSignIn: (email: string) => Promise<void>;
    signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const actionCodeSettings = {
    url: typeof window !== 'undefined' ? `${window.location.origin}/login/verify` : '',
    handleCodeInApp: true,
};

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<FirebaseUser | null>(null);
    const [userData, setUserData] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            setUser(firebaseUser);

            if (firebaseUser) {
                // Fetch or create user document
                const userRef = doc(db, 'users', firebaseUser.uid);
                const userSnap = await getDoc(userRef);

                if (userSnap.exists()) {
                    setUserData(userSnap.data() as User);
                } else {
                    // Create new user document
                    const newUser: User = {
                        id: firebaseUser.uid,
                        email: firebaseUser.email || '',
                        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
                        defaultReminderDays: 3,
                        createdAt: new Date(),
                    };
                    await setDoc(userRef, newUser);
                    setUserData(newUser);
                }
            } else {
                setUserData(null);
            }

            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const sendMagicLink = async (email: string) => {
        await sendSignInLinkToEmail(auth, email, {
            ...actionCodeSettings,
            url: `${window.location.origin}/login/verify`,
        });
        window.localStorage.setItem('emailForSignIn', email);
    };

    const completeSignIn = async (email: string) => {
        if (isSignInWithEmailLink(auth, window.location.href)) {
            await signInWithEmailLink(auth, email, window.location.href);
            window.localStorage.removeItem('emailForSignIn');
        }
    };

    const signOut = async () => {
        await firebaseSignOut(auth);
        setUser(null);
        setUserData(null);
    };

    return (
        <AuthContext.Provider value={{ user, userData, loading, sendMagicLink, completeSignIn, signOut }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
