import { FileMetadata } from './file-metadata.model';

export interface MessageAttachment {
  id: string;

  order: number;
  caption: string | null;

  file: FileMetadata;
}