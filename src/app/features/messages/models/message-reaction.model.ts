import { ReactionType } from './message.enums';

export interface MessageReaction {
  id: string;
  messageId: string;
  userId: string;

  userName: string;

  reactionType: ReactionType;

  createdAt: string;
  updatedAt: string | null;
}