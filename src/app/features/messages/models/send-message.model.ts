import { MessageType } from './message.enums';

export interface SendMessage {
  conversationId: string;
  content: string;
  messageType: MessageType;
  replyToMessageId: string | null;
  sendAt: string | null;
}