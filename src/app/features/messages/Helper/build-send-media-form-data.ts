import { SendMedia } from '../models/send-media.model';

export function buildSendMediaFormData(data: SendMedia): FormData {

  const formData = new FormData();

  formData.append('ConversationId', data.conversationId);

  if (data.content !== null) {
    formData.append('Content', data.content);
  }

  if (data.replyToMessageId) {
    formData.append('ReplyToMessageId', data.replyToMessageId);
  }

  data.files.forEach(file => {
    formData.append('Files', file);
  });

  return formData;
}