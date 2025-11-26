import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import {
  getUserProfile,
  updateUserProfile as updateUserProfileService,
  followUser as followUserService,
  unfollowUser as unfollowUserService,
} from '../services/userService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profileLoading, setProfileLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const profile = await getUserProfile(firebaseUser.uid);
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
          photoURL: firebaseUser.photoURL,
          ...profile,
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const refreshUserProfile = useCallback(
    async (targetUid) => {
      const uid = targetUid || auth.currentUser?.uid;
      if (!uid) {
        return null;
      }

      try {
        setProfileLoading(true);
        const profile = await getUserProfile(uid);
        if (profile) {
          setUser((prev) =>
            prev
              ? {
                  ...prev,
                  ...profile,
                }
              : profile
          );
        }
        return profile;
      } catch (error) {
        console.error('Profil yenileme hatası:', error);
        return null;
      } finally {
        setProfileLoading(false);
      }
    },
    []
  );

  const updateProfileData = async (data) => {
    try {
      const uid = auth.currentUser?.uid;
      if (!uid) {
        throw new Error('Kullanıcı oturumu bulunamadı');
      }
      await updateUserProfileService(uid, data);
      await refreshUserProfile(uid);
      return { success: true };
    } catch (error) {
      console.error('Profil güncelleme hatası:', error);
      return { success: false, error: error.message };
    }
  };

  const followUser = async (targetUid) => {
    try {
      const uid = auth.currentUser?.uid;
      if (!uid) {
        throw new Error('Takip için giriş yapın');
      }
      await followUserService(uid, targetUid);
      await refreshUserProfile(uid);
      return { success: true };
    } catch (error) {
      console.error('Takip hatası:', error);
      return { success: false, error: error.message };
    }
  };

  const unfollowUser = async (targetUid) => {
    try {
      const uid = auth.currentUser?.uid;
      if (!uid) {
        throw new Error('Takipten çıkmak için giriş yapın');
      }
      await unfollowUserService(uid, targetUid);
      await refreshUserProfile(uid);
      return { success: true };
    } catch (error) {
      console.error('Takipten çıkma hatası:', error);
      return { success: false, error: error.message };
    }
  };

  // Email ve şifre ile kayıt
  const signUp = async (
    email,
    password,
    fullName,
    username,
    phone = null,
    verificationMethod = 'email'
  ) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Profili güncelle
      await updateProfile(user, {
        displayName: fullName,
      });

      // Firestore'a kullanıcı bilgilerini kaydet
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        email: email,
        fullName: fullName,
        username: username,
        photoURL: null,
        bio: '',
        followers: [],
        following: [],
        postsCount: 0,
        phone: phone || null,
        verificationMethod,
        isVerified: true,
        createdAt: new Date().toISOString(),
      });

      return { success: true };
    } catch (error) {
      console.error('Sign up error:', error);
      return { success: false, error: error.message };
    }
  };

  // Email ve şifre ile giriş
  const signIn = async (email, password) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      return { success: true };
    } catch (error) {
      console.error('Sign in error:', error);
      return { success: false, error: error.message };
    }
  };

  // Çıkış
  const logOut = async () => {
    try {
      await signOut(auth);
      return { success: true };
    } catch (error) {
      console.error('Sign out error:', error);
      return { success: false, error: error.message };
    }
  };

  const value = {
    user,
    loading,
    profileLoading,
    refreshUserProfile,
    updateProfile: updateProfileData,
    followUser,
    unfollowUser,
    signUp,
    signIn,
    logOut,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
