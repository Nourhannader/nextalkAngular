export interface SendMedia {
  conversationId: string;
  content: string | null;
  replyToMessageId: string | null;
  files: File[];
}