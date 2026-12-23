import { MessageType } from './conversation.enums';

export interface LastMessage {
  id: string;
  senderId: string;
  senderName: string | null;

  content: string;
  type: MessageType;

  sendAt: string;
  isDeleted: boolean;
}