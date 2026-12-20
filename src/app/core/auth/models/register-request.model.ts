import { DeviceType } from "./login-request.model";

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  userName: string;
  phone?: string | null;

  email: string;
  password: string;
  confirmPassword: string;

  imageFile?: File | null;

  deviceId: string;
  deviceName?: string | null;
  deviceType: DeviceType;
}