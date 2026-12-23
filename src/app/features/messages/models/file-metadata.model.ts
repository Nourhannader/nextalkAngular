import { FileCategory, FileProcessingStatus} from './message.enums';

export interface FileMetadata {
  id: string;

  originalName: string;
  contentType: string;

  size: number;

  fileUrl: string | null;
  thumbnailUrl: string | null;

  width: number | null;
  height: number | null;

  durationSeconds: number | null;

  category: FileCategory;
  processingStatus: FileProcessingStatus;

  order: number;
  caption: string | null;
}