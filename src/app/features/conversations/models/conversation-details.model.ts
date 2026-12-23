import { ConversationType, ConversationRole } from './conversation.enums';
import { ConversationImage } from './conversation-image.model';
import { ConversationMember } from './conversation-member.model';

export interface ConversationDetails {
  id: string;
  type: ConversationType;

  title: string | null;
  description: string | null;

  image: ConversationImage | null;

  membersCount: number;
  currentUserRole: ConversationRole | null;

  members: ConversationMember[];

  createdAt: string;
}