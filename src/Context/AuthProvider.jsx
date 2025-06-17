import { useEffect, useState } from "react";
import { auth } from "../Firebase/firebase";
import { createUserWithEmailAndPassword, GithubAuthProvider, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import { AuthContext } from "./AuthContext";


const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const provider = new GoogleAuthProvider();
    const githubProvider = new GithubAuthProvider();


    const googleLogin = () => {
        return signInWithPopup(auth, provider);
    }
    const githubLogin = () => {
        return signInWithPopup(auth, githubProvider);
    }


    const createUser = (email, password, name, photo) => {
        return createUserWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                return updateProfile(userCredential.user, {
                    displayName: name,
                    photoURL: photo,
                }).then(() => userCredential);
            });
    };

    const signInUser = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password)
    }

    const signOutUser = () => {
        return signOut(auth);
    }


    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);


    const userInfo = {
        createUser,
        signInUser,
        user,
        signOutUser,
        googleLogin,
        githubLogin,
        loading
    }


    return (
        <AuthContext value={userInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;