import { useContext } from "react";
// Import the AuthContext, which contains authentication-related data and functions
import{AuthContext} from "../contexts/AuthContext";

// Custom hook to called 'useAuth'
export const useAuth = () => {
    // Access the AuthContext using useContext, like asking React "What is the current authentication info?"
    const context = useContext(AuthContext);

    // If there is no context (meaning this hook is used outside of an AuthProvider), throw an error
    if(!context){
        throw new Error("useAuth must be used within an AuthProvider");
    }

    // Return the context, so components using this hook can access authentication data and functions
    return context;
}