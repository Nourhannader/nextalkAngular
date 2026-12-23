import { ConversationMember } from './conversation-member.model';


export interface ConversationMemberDetails extends ConversationMember {
  leftAt: string | null;
  lastReadAt: string | null;

  isBanned: boolean;
  bannedAt: string | null;
  banReason: string | null;
}