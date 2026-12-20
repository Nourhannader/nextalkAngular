import { Injectable,signal } from '@angular/core';
import { UserProfile } from '../models/user-profile.model';


@Injectable()
export class CurrentUserService {
  private readonly _user = signal<UserProfile | null>(null);

  readonly user = this._user.asReadonly();

    setUser(user: UserProfile): void {
       this._user.set(user);
    }

    clearUser(): void {
        this._user.set(null);
    }

    get currentUser(): UserProfile | null {
        return this._user();
    }
    
    get fullName(): string {
        const user = this._user();
        return user ? `${user.firstName} ${user.lastName}` : '';    
    }
}
