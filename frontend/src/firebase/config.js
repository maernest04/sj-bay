import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';
import databaseAPI from './databaseAPI.json';   // NOTE: This file is in .gitignore of frontend

// Initializing Firebase
const app = initializeApp(databaseAPI);

// Initializing Firebase services for Frontend
export const auth = getAuth(app);
export const storage = getStorage(app);

export default app;