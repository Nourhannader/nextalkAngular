import { MessageType } from './message.enums';

export interface ReplyPreview {
  id: string;
  senderId: string;
  senderName: string;

  content: string | null;

  messageType: MessageType;

  isDeletedForEveryone: boolean;
}