export interface LoginRequest {
  email: string;
  password: string;

  deviceId: string;
  deviceName?: string | null;
  deviceType: DeviceType;
}

export enum DeviceType
{
    Unknown = 0,
    Android = 1,
    IOS = 2,
    Web = 3,
    Desktop = 4
}