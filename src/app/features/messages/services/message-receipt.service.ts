import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { API_BASE_URL } from '../../../core/http/api.config';
import { ApiResponse } from '../../../core/auth/models/api-response.model';

import { MessageRecipientStatus } from '../models/message-recipient-status.model';
import { MessageStatusSummary } from '../models/message-status-summary.model';

@Injectable({
  providedIn: 'root'
})
export class MessageReceiptService {
    private http = inject(HttpClient);
    private apiUrl = inject(API_BASE_URL);
    
    private endpoint = `${this.apiUrl}/MessageReceipts`;

    getRecipients(messageId: string): Observable<MessageRecipientStatus[]> {
        return this.http.get<MessageRecipientStatus[]>(`${this.endpoint}/${messageId}/recipients`);
    }

    getStatusSummary(messageId: string): Observable<MessageStatusSummary> {
        return this.http.get<MessageStatusSummary>(`${this.endpoint}/${messageId}/status-summary`);
    }
}
