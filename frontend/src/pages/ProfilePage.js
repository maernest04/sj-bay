import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import ProfileSection from '../components/user/ProfileSection';
import PersonalListings from '../components/user/PersonalListings';
import PurchaseHistory from '../components/user/PurchaseHistory';
import AccountSettings from '../components/user/AccountSettings';
import '../styles/pages/ProfilePage.css';

function ProfilePage() {
    const { user } = useAuth();

    // Redirect to login if user is not authenticated
    if (!user) {
        return <Navigate to="/login" />;
    }

    return (
        <div className="profile-page">
            <div className="profile-header">
                <h1>Your Profile</h1>
                <p>Manage your account and view your account activity</p>
            </div>
            
            <div className="profile-content">
                <div className="profile-left">
                    <ProfileSection />
                    <AccountSettings />
                </div>
                <div className="profile-right">
                    <PersonalListings />
                    <PurchaseHistory />
                </div>
            </div>
        </div>
    );
}

export default ProfilePage;