'use client';
import {
  Auth, // Import Auth type for type hinting
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile
  // Assume getAuth and app are initialized elsewhere
} from 'firebase/auth';

/** Initiate anonymous sign-in (non-blocking). */
export function initiateAnonymousSignIn(authInstance: Auth): void {
  // CRITICAL: Call signInAnonymously directly. Do NOT use 'await signInAnonymously(...)'.
  signInAnonymously(authInstance);
  // Code continues immediately. Auth state change is handled by onAuthStateChanged listener.
}

/** Initiate email/password sign-up (non-blocking). */
export function initiateEmailSignUp(authInstance: Auth, email: string, password: string, displayName: string): void {
  createUserWithEmailAndPassword(authInstance, email, password)
    .then((userCredential) => {
      // After user is created, update their profile with the displayName.
      // onAuthStateChanged will handle redirecting and creating the firestore doc.
      return updateProfile(userCredential.user, { displayName });
    })
    .catch((error) => {
      // TODO: Surface this error to the user via toast
      console.error("Sign up failed", error);
    });
}

/** Initiate email/password sign-in (non-blocking). */
export function initiateEmailSignIn(authInstance: Auth, email: string, password: string): void {
  // CRITICAL: Call signInWithEmailAndPassword directly. Do NOT use 'await signInWithEmailAndPassword(...)'.
  signInWithEmailAndPassword(authInstance, email, password).catch(error => {
    // Special handling for the admin user. If they don't exist, create them.
    if (email === 'thejusttcase@gmail.com' && error.code === 'auth/user-not-found') {
      createUserWithEmailAndPassword(authInstance, email, password).catch(signUpError => {
        console.error("Admin account creation failed", signUpError);
      });
    } else {
      console.error("Sign in failed", error);
      // Here you could add a toast message to inform the user of the error.
    }
  });
}

export function initiateGoogleSignIn(authInstance: Auth): void {
  const provider = new GoogleAuthProvider();
  signInWithPopup(authInstance, provider)
    .catch((error) => {
      // This is a common scenario and not a "real" error.
      // We can safely ignore it or log it for debugging if needed.
      if (error.code === 'auth/popup-closed-by-user') {
        console.log('Sign-in popup closed by user.');
      } else {
        // For other errors, log them to the console.
        console.error('Google sign-in error:', error);
      }
    });
}
