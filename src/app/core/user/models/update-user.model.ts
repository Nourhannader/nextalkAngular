export interface UpdateUserRequest {
  firstName?: string | null;
  lastName?: string | null;
  userName?: string | null;
  phone?: string | null;
  bio?: string | null;
  imageFile?: File | null;
}
