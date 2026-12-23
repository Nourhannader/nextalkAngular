import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { API_BASE_URL } from '../../../core/http/api.config';
import { ApiResponse } from '../../../core/auth/models/api-response.model';
import { Message } from '../../messages/models/message.model';

@Injectable({
  providedIn: 'root'
})
export class MediaService {
    private http = inject(HttpClient);
    private apiUrl = inject(API_BASE_URL);
    
    private endpoint = `${this.apiUrl}/Media`;

    sendMedia(formData: FormData): Observable<ApiResponse<Message>> {
        return this.http.post<ApiResponse<Message>>(`${this.endpoint}`, formData);
    }

    downloadMedia(messageId: string,attachmentId: string): Observable<Blob> {
        return this.http.get(`${this.endpoint}/${messageId}/attachments/${attachmentId}`, { responseType: 'blob' });
    }
}
