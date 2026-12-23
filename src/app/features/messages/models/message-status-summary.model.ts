export interface MessageStatusSummary {
  messageId: string;

  recipientCount: number;
  sentCount: number;
  deliveredCount: number;
  readCount: number;
}