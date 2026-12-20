import { Injectable,inject,signal } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable,of,throwError} from "rxjs";
import {catchError,map,finalize,shareReplay,switchMap,tap} from "rxjs";

import { API_BASE_URL } from '../../http/api.config';

import { ApiResponse } from '../models/api-response.model';
import { LoginRequest } from '../models/login-request.model';
import { RegisterRequest } from '../models/register-request.model';
import { AuthResponse } from '../models/auth-response.model';
import { UserProfile } from '../models/user-profile.model';

import { CurrentUserService } from './current-user.service';
import { DeviceInfoService } from './device-info.service';


@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private readonly http = inject(HttpClient);
    private readonly apiUrl=inject(API_BASE_URL);
    private readonly currentUserService=inject(CurrentUserService);
    private readonly deviceInfoService=inject(DeviceInfoService);

    private readonly authUrl = `${this.apiUrl}/auth`;
    private readonly userUrl = `${this.apiUrl}/user`;

    private deviceSessionId: string | null = null;
    private accessToken: string | null = null;
    private refreshRequest$?: Observable<string>;
    private authenticated = signal(false);
    readonly isAuthenticated =this.authenticated.asReadonly();

    get token(): string | null {
        return this.accessToken;
    }

    get currentDeviceSessionId(): string | null {
        return this.deviceSessionId;
    }
    //=================================
    //login
    //=================================
    Login(data : LoginRequest) : Observable<AuthResponse> {
        const formData = new FormData();

        formData.append('Email', data.email);
        formData.append('Password', data.password);
        formData.append('DeviceId', data.deviceId);
        formData.append('DeviceName', data.deviceName ?? '');
        formData.append('DeviceType', data.deviceType.toString());

        return this.http.post<ApiResponse<AuthResponse>>(
            `${this.authUrl}/login`,
            formData,
            { withCredentials: true }
        ).pipe(
            map(response => this.extractData(response)),

            tap(response => this.setSession(response)),

            switchMap(response =>this.loadCurrentUser().pipe(map(() => response)))
        );
        
        
    }

    //=================================
    //register
    //=================================
    Register(data : RegisterRequest) : Observable<AuthResponse> {
        const formData = new FormData();
        formData.append('FirstName', data.firstName);
        formData.append('LastName', data.lastName);
        formData.append('UserName', data.userName);
        formData.append('Email', data.email);
        formData.append('Password', data.password);
        formData.append('ConfirmPassword', data.confirmPassword);

        formData.append('DeviceId', data.deviceId);
        formData.append('DeviceName', data.deviceName ?? '');
        formData.append('DeviceType', data.deviceType.toString());

       if (data.phone) {
         formData.append('Phone', data.phone);
        }

       if (data.imageFile) {
          formData.append('ImageFile', data.imageFile);
        }

     return this.http.post<ApiResponse<AuthResponse>>(
            `${this.authUrl}/register`,
            formData,
            { withCredentials: true }
        ).pipe(
            map(response => this.extractData(response)),

            tap(response => this.setSession(response)),

            switchMap(response =>this.loadCurrentUser().pipe(map(() => response)))
        );
    }

    //=================================
    //refresh token
    //=================================
    refreshToken(): Observable<string> {
        if (this.refreshRequest$) {
            return this.refreshRequest$;
        }

        this.refreshRequest$ =
         this.http.post<ApiResponse<AuthResponse>>(
         `${this.authUrl}/refresh`,
         {},
        { withCredentials: true }
      ).pipe(

        map(response => this.extractData(response)),
        tap(response => {
          this.accessToken = response.accessToken;
          this.authenticated.set(true);
        }),

        map(response => response.accessToken),
        catchError(error => {
          this.clearSession();
          return throwError(() => error);
        }),

        finalize(() => {
          this.refreshRequest$ = undefined;
        }),

        shareReplay({
          bufferSize: 1,
          refCount: false
        })
      );

      return this.refreshRequest$;
    }

    //=================================
    //load current user
    //=================================
    loadCurrentUser(): Observable<UserProfile> {
       return this.http.get<ApiResponse<UserProfile>>(
      `${this.userUrl}/me`
    ).pipe(

      map(response => this.extractData(response)),

      tap(user => {this.currentUserService.setUser(user);})
    );
    }

    //=================================
    //initialize session
    //=================================
    initializeSession(): Observable<boolean> {

      return this.refreshToken().pipe(
        switchMap(() => this.loadCurrentUser()),
        map(() => true),
        catchError(() => {
        this.clearSession();
        return of(false); })
        );
    }

    //=================================
    //logout current device
    //=================================
    logout(): Observable<void> {

    return this.http.post<ApiResponse<unknown>>(
      `${this.authUrl}/Logout`,
      {},
      { withCredentials: true }
    ).pipe(
      map(() => undefined),
      finalize(() => {this.clearSession();})
    );
    }

    //=================================
    //logout all devices
    //=================================
    logoutAll(): Observable<void> {

    return this.http.post<ApiResponse<unknown>>(
      `${this.authUrl}/logout-all`,
      {},
      { withCredentials: true }
    ).pipe(
      map(() => undefined),
      finalize(() => {this.clearSession();})
    );
    }

    //=================================
    // private methods
    //=================================

    //set session
    private setSession(response: AuthResponse): void {

      this.accessToken = response.accessToken;
       
      this.deviceSessionId = response.deviceSessionId;

      this.authenticated.set(true);
    }

    //clear session
    private clearSession(): void {

       this.accessToken = null;

       this.deviceSessionId = null;

       this.authenticated.set(false);

       this.currentUserService.clearUser();
    }

    //extract data from api response
    private extractData<T>(response: ApiResponse<T>): T {

       if (!response.success || response.data === null) {
         throw new Error(response.message || 'Request failed');
        }

        return response.data;
    }

}
