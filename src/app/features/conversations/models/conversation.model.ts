import { ConversationType, ConversationRole } from './conversation.enums';
import { ConversationImage } from './conversation-image.model';
import { LastMessage } from './last-message.model';

export interface Conversation {
  id: string;
  type: ConversationType;

  title: string | null;
  description: string | null;

  image: ConversationImage | null;
  lastMessage: LastMessage | null;

  unreadCount: number;
  currentUserRole: ConversationRole | null;

  createdAt: string;
}