import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyDR-pmGZzbR90hrWBZM9UWTZYNp4bvc3NE',
  authDomain: 'firetasks-94820.firebaseapp.com',
  projectId: 'firetasks-94820',
  storageBucket: 'firetasks-94820.firebasestorage.app',
  messagingSenderId: '125244715424',
  appId: '1:125244715424:web:79966bfc7d7e46dd8374c5',
  measurementId: 'G-HLXWJZ18NT',
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
