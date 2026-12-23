import { ReactionType } from './message.enums';

export interface AddReaction {
  messageId: string;
  reactionType: ReactionType;
}