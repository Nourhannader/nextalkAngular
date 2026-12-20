import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, tap } from 'rxjs';

import { API_BASE_URL } from '../../http/api.config';
import { ApiResponse } from '../../auth/models/api-response.model';
import {UpdateUserRequest} from '../models/update-user.model';
import { UserProfile } from '../../auth/models/user-profile.model';

import { CurrentUserService } from '../../auth/services/current-user.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {
    private readonly http = inject(HttpClient);
    private readonly apiUrl = inject(API_BASE_URL);
    private readonly currentUser =inject(CurrentUserService);
    private readonly userUrl = `${this.apiUrl}/user`;

    getProfile(): Observable<UserProfile> {

       return this.http.get<ApiResponse<UserProfile>>(
         `${this.userUrl}/me`
        ).pipe(
        map(response => this.extractData(response)),
        tap(user => this.currentUser.setUser(user)));
    }

    updateProfile(data: UpdateUserRequest): Observable<UserProfile> {

        const formData = new FormData();

        if (data.firstName !== undefined && data.firstName !== null)
          formData.append('FirstName', data.firstName);

        if (data.lastName !== undefined && data.lastName !== null)
           formData.append('LastName', data.lastName);

        if (data.userName !== undefined && data.userName !== null)
          formData.append('UserName', data.userName);

        if (data.phone !== undefined && data.phone !== null)
          formData.append('Phone', data.phone);

        if (data.bio !== undefined && data.bio !== null)
           formData.append('Bio', data.bio);

        if (data.imageFile)
           formData.append('ImageFile', data.imageFile);

        return this.http.put<ApiResponse<UserProfile>>(
          `${this.userUrl}/me`,
           formData
        ).pipe(
         map(response => this.extractData(response)),
         tap(user => this.currentUser.setUser(user)) );
   }  
    
   deleteProfileImage(): Observable<void> {

       return this.http.delete(
         `${this.userUrl}/image`
        ).pipe(
         map(() => undefined)
        );
    }

  private extractData<T>(response: ApiResponse<T>): T {

    if (!response.success || response.data === null) {
      throw new Error(response.message);
    }

    return response.data;
  }
}