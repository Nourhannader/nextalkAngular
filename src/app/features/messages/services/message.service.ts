import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { API_BASE_URL } from '../../../core/http/api.config';
import {ApiResponse} from '../../../core/auth/models/api-response.model'

import { Message } from '../models/message.model';
import { SendMessage } from '../models/send-message.model';
import { PagedResult } from '../models/paged-result.model';
import { ForwardMessage } from '../models/forward-message.model';
import { DeleteForMeResult } from '../models/delete-for-me-result.model';
import { DeleteMessageResult } from '../models/delete-message-result.model';
@Injectable({
    providedIn: 'root'
})
export class MessageService {
    private http = inject(HttpClient);
    private apiUrl = inject(API_BASE_URL);

    private endpoint = `${this.apiUrl}/Messages`;

    sendMessage(data : SendMessage): Observable<Message> {
        return this.http.post<Message>(this.endpoint, data);
    }

    getMessages(conversationId: string, pageNumber: number=1, pageSize: number=20): Observable<PagedResult<Message>> {
        const params = new HttpParams()
            .set('pageNumber', pageNumber.toString())
            .set('pageSize', pageSize.toString());

            return this.http.get<PagedResult<Message>>(`${this.endpoint}/conversation/${conversationId}`,{ params})
    }

    forwardMessage(data: ForwardMessage): Observable<ApiResponse<Message[]>> {
        return this.http.post<ApiResponse<Message[]>>(`${this.endpoint}/forward`, data);

    }

    deleteForMe(messageId: string): Observable<DeleteForMeResult> {
        return this.http.delete<DeleteForMeResult>(`${this.endpoint}/${messageId}/me`);
    }

    deleteForEveryone(messageId: string): Observable<DeleteMessageResult> {
        return this.http.delete<DeleteMessageResult>(`${this.endpoint}/${messageId}/everyone`);
    }

    sendFile(formData: FormData): Observable<Message> {
        return this.http.post<Message>(`${this.endpoint}/file`, formData);
    }
}
