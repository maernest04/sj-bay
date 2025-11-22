import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import '../../styles/components/ProfileSection.css';

function ProfileSection() {
    const { user } = useAuth();
    const [bio, setBio] = useState('');
    const [isEditing, setIsEditing] = useState(false);

    const handleSaveBio = () => {
        // TODO: Save bio to user profile in database
        console.log('Saving bio:', bio);
        setIsEditing(false);
    };

    return (
        <div className="profile-section">
            <h2>Profile Information</h2>
            <div className="profile-info">
                <div className="info-item">
                    <label>Name:</label>
                    <span>{user.name}</span>
                </div>
                <div className="info-item">
                    <label>Email:</label>
                    <span>{user.email}</span>
                </div>
                <div className="info-item">
                    <label>Email Verified:</label>
                    <span className={user.emailVerified ? 'verified' : 'not-verified'}>
                        {user.emailVerified ? 'Yes' : 'No'}
                    </span>
                </div>
                {/* <div className="bio-section">
                    <label>Bio:</label>
                    {isEditing ? (
                        <div className="bio-edit">
                            <textarea
                                value={bio}
                                onChange={(e) => setBio(e.target.value)}
                                placeholder="Tell others about yourself..."
                                rows="3"
                            />
                            <div className="bio-actions">
                                <button onClick={handleSaveBio} className="save-btn">
                                    Save
                                </button>
                                <button onClick={() => setIsEditing(false)} className="cancel-btn">
                                    Cancel
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="bio-display">
                            <p>{bio || 'No bio added yet.'}</p>
                            <button onClick={() => setIsEditing(true)} className="edit-btn">
                                Edit Bio
                            </button>
                        </div>
                    )}
                </div> */}
            </div>
        </div>
    );
}

export default ProfileSection;