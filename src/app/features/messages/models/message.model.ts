import { MessageType, SystemMessageType } from './message.enums';

import { ReplyPreview } from './reply-preview.model';
import { VoiceNote } from './voice-note.model';
import { Sticker } from './sticker.model';
import { FileMetadata } from './file-metadata.model';
import { MessageAttachment } from './message-attachment.model';
import { MessageReaction } from './message-reaction.model';
import { MessageRecipientStatus } from './message-recipient-status.model';

export interface Message {
  id: string;
  conversationId: string;

  senderId: string;
  senderName: string;

  content: string | null;
  messageType: MessageType;
  createdAt: string;

  isEdited: boolean;

  replyTo: ReplyPreview | null;

  isForwarded: boolean;
  isDeletedForEveryone: boolean;

  isEncrypted: boolean;
  encryptionVersion: string | null;

  voiceNote: VoiceNote | null;
  sticker: Sticker | null;

  isSystemMessage: boolean;
  systemMessageType: SystemMessageType | null;

  files: FileMetadata[];
  reactions: MessageReaction[];
  recipientStatuses: MessageRecipientStatus[];

  attachments: MessageAttachment[];
}