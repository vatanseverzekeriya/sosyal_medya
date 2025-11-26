import {
  doc,
  getDoc,
  updateDoc,
  writeBatch,
  arrayUnion,
  arrayRemove,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../config/firebase';

const userDocRef = (uid) => doc(db, 'users', uid);

const normalizeProfile = (data = {}) => ({
  followers: [],
  following: [],
  bio: '',
  username: '',
  fullName: '',
  photoURL: null,
  postsCount: 0,
  ...data,
});

export const getUserProfile = async (uid) => {
  if (!uid) {
    return null;
  }

  const snapshot = await getDoc(userDocRef(uid));
  if (!snapshot.exists()) {
    return null;
  }

  return normalizeProfile(snapshot.data());
};

export const updateUserProfile = async (uid, data) => {
  if (!uid) {
    throw new Error('Kullanıcı bulunamadı');
  }

  await updateDoc(userDocRef(uid), {
    ...data,
    updatedAt: serverTimestamp(),
  });
};

export const followUser = async (currentUid, targetUid) => {
  if (!currentUid || !targetUid) {
    throw new Error('Takip işlemi için kullanıcı kimlikleri gereklidir.');
  }

  if (currentUid === targetUid) {
    throw new Error('Kendi hesabınızı takip edemezsiniz.');
  }

  const batch = writeBatch(db);
  batch.update(userDocRef(currentUid), {
    following: arrayUnion(targetUid),
    updatedAt: serverTimestamp(),
  });
  batch.update(userDocRef(targetUid), {
    followers: arrayUnion(currentUid),
    updatedAt: serverTimestamp(),
  });
  await batch.commit();
};

export const unfollowUser = async (currentUid, targetUid) => {
  if (!currentUid || !targetUid) {
    throw new Error('Takipten çıkmak için kullanıcı kimlikleri gereklidir.');
  }

  const batch = writeBatch(db);
  batch.update(userDocRef(currentUid), {
    following: arrayRemove(targetUid),
    updatedAt: serverTimestamp(),
  });
  batch.update(userDocRef(targetUid), {
    followers: arrayRemove(currentUid),
    updatedAt: serverTimestamp(),
  });
  await batch.commit();
};
