'use client';

import { onAuthStateChanged, type User } from 'firebase/auth';
import { useEffect, useState } from 'react';

import { useAuth } from '..';

export function useUser() {
  const auth = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [aac, setAac] = useState<any>(null); // App-specific user data.

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        // Fetch user data from MongoDB when auth state changes
        try {
          const response = await fetch(`/api/users/profile?email=${encodeURIComponent(user.email || '')}`);
          if (response.ok) {
            const userData = await response.json();
            setAac(userData);
          } else {
            // User doesn't exist in MongoDB yet, set minimal data
            setAac({
              email: user.email,
              displayName: user.displayName,
              fullName: user.displayName || '',
            });
          }
        } catch (error) {
          console.error('Error fetching user profile:', error);
          // Fallback to minimal data on error
          setAac({
            email: user.email,
            displayName: user.displayName,
            fullName: user.displayName || '',
          });
        }
      } else {
        setAac(null);
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, [auth]);

  return { user, aac, isLoading };
}
