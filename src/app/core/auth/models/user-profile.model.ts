export interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  userName: string;

  email: string | null;
  phone: string | null;
  bio: string | null;

  profileImageUrl: string | null;

  isOnline: boolean;
  lastSeenAt: string | null;
}