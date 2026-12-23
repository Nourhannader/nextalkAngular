import { ConversationRole } from './conversation.enums';

export interface ConversationMember {
  userId: string;
  userName: string;
  profileImageUrl: string | null;

  role: ConversationRole;

  joinedAt: string;

  isMutedByAdmin: boolean;
  mutedUntil: string | null;
}