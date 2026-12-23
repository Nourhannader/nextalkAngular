export interface CreateGroup {
  title: string;
  description: string | null;
  image: File | null;
  memberIds: string[];
}