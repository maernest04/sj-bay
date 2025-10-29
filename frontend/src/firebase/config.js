import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';
import serviceAccountKeyFrontend from './serviceAccountKeyFrontend.json';   // NOTE: This file is in .gitignore of frontend,
                                                                            // however it is the same file as backend serviceAccountKey

// Initializing Firebase
const app = initializeApp(serviceAccountKeyFrontend);

// Initializing Firebase services for Frontend
export const auth = getAuth(app);
export const storage = getStorage(app);

export default app;