import { Injectable ,inject} from '@angular/core';
import { HttpClient , HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../../../core/http/api.config';

import {ConversationMember } from '../models/conversation-member.model';
import {BanMember } from '../models/ban-member.model';
import {MuteConversation } from '../models/mute-conversation.model';



@Injectable({
    providedIn: 'root'
})
export class GroupMemberService {
    private http=inject(HttpClient);
    private apiUrl=inject(API_BASE_URL);

    private getEndpoint(groupId: string): string {
    return `${this.apiUrl}/groups/${groupId}/members`;}

    getMembers(groupId: string): Observable<ConversationMember[]> {
        return this.http.get<ConversationMember[]>(this.getEndpoint(groupId));
    }

    addMember(groupId: string, userId: string): Observable<void> {
        const params = new HttpParams().set('userId', userId);
        return this.http.post<void>(this.getEndpoint(groupId), null, { params });
    }

    removeMember(groupId: string, userId: string): Observable<void> {
       
        return this.http.delete<void>(`${this.getEndpoint(groupId)}/${userId}`);
    }

    promoteMember(groupId: string, userId: string): Observable<void> {
        return this.http.post<void>(`${this.getEndpoint(groupId)}/${userId}/promote`, {});
    }

    demoteMember(groupId: string, userId: string): Observable<void> {
        return this.http.post<void>(`${this.getEndpoint(groupId)}/${userId}/demote`, {});
    }
    
    banMember(groupId: string, userId: string, banData: BanMember): Observable<void> {
        return this.http.post<void>(`${this.getEndpoint(groupId)}/${userId}/ban`, banData);
    }

    unbanMember(groupId: string, userId: string): Observable<void> {
        return this.http.delete<void>(`${this.getEndpoint(groupId)}/${userId}/ban`, {});
    }

    muteMember(groupId: string, userId: string, muteData: MuteConversation): Observable<void> {
        return this.http.post<void>(`${this.getEndpoint(groupId)}/${userId}/mute`, muteData);
    }
    
    unmuteMember(groupId: string, userId: string): Observable<void> {
        return this.http.delete<void>(`${this.getEndpoint(groupId)}/${userId}/mute`, {});
    }

    transferOwnership(groupId: string, userId: string): Observable<void> {
        return this.http.post<void>(`${this.getEndpoint(groupId)}/${userId}/role`, {});
    }
}
