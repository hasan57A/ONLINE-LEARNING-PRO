import React from 'react';
import type { User } from '../../types';

interface UserAvatarProps {
  user?: Pick<User, 'fullName' | 'avatarUrl'> | null;
  className?: string; // size / shape / gradient classes
}

/** Shows the profile picture, or the first letter of the name when there is none. */
export const UserAvatar: React.FC<UserAvatarProps> = ({ user, className = '' }) => {
  const initial = (user?.fullName || 'U').charAt(0).toUpperCase();
  if (user?.avatarUrl) {
    return (
      <img
        src={user.avatarUrl}
        alt={user.fullName || 'Profile'}
        loading="lazy"
        className={`object-cover shrink-0 ${className}`}
      />
    );
  }
  return <div className={`flex items-center justify-center font-bold shrink-0 ${className}`}>{initial}</div>;
};
