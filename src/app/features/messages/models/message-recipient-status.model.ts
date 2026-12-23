import { MessageStatus } from './message.enums';

export interface MessageRecipientStatus {
  id: string;
  messageId: string;
  userId: string;

  userName: string | null;

  status: MessageStatus;

  sentAt: string | null;
  deliveredAt: string | null;
  readAt: string | null;
}