import { FileProcessingStatus } from './message.enums';

export interface VoiceNote {
  id: string;
  fileId: string;

  fileUrl: string;

  durationSeconds: number;

  waveform: number[];

  processingStatus: FileProcessingStatus;
}