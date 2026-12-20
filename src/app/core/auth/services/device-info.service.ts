import { Injectable } from '@angular/core';
import { DeviceType } from '../models/login-request.model';

export interface DeviceInfo {
  deviceId: string;
  deviceName: string;
  deviceType: number;
}

@Injectable({
    providedIn: 'root'
})
export class DeviceInfoService {
    private readonly storageKey = 'nextalk_device_id';

    getDeviceInfo(): DeviceInfo {
        let deviceId = localStorage.getItem(this.storageKey);
        if (!deviceId) {
            deviceId = crypto.randomUUID();
            localStorage.setItem(this.storageKey, deviceId);
        }

        return {
            deviceId,
            deviceName: this.getDeviceName(),
            deviceType: this.getDeviceType()
        };
    }

    private getDeviceType(): number {
        const userAgent= navigator.userAgent ;
        if (/android/i.test(userAgent)) {
            return DeviceType.Android;
        } else if (/iPad|iPhone|iPod/.test(userAgent) && !('MSStream' in window)) {
            return DeviceType.IOS;
        } else if (/Win|Mac|Linux/.test(userAgent)) {
            return DeviceType.Desktop;
        } else {
            return DeviceType.Web;
        }
    }

    private getDeviceName(): string {
        const userAgent = navigator.userAgent;
        if (/android/i.test(userAgent)) {
            return 'Android Device';
        } else if (/iPad|iPhone|iPod/.test(userAgent) && !('MSStream' in window)) {
            return 'iOS Device';
        } else if (/Win|Mac|Linux/.test(userAgent)) {
            return 'Desktop Device';
        } else {
            return 'Web Browser';
        }
    }
}
