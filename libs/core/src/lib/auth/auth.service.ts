import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User, UserModel, UserRole } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$: Observable<User | null> = this.currentUserSubject.asObservable();

  // Mock user for development
  private mockUsers: User[] = [
    new UserModel(
      '1',
      'manager@matchday.com',
      'John Manager',
      [UserRole.MANAGER, UserRole.PLAYER],
      new Date(),
      new Date(),
      'https://i.pravatar.cc/150?img=1'
    ),
    new UserModel(
      '2',
      'coach@matchday.com',
      'Sarah Coach',
      [UserRole.COACH, UserRole.PLAYER],
      new Date(),
      new Date(),
      'https://i.pravatar.cc/150?img=2'
    ),
    new UserModel(
      '3',
      'player@matchday.com',
      'Mike Player',
      [UserRole.PLAYER],
      new Date(),
      new Date(),
      'https://i.pravatar.cc/150?img=3'
    ),
  ];

  constructor() {
    // Auto-login with mock manager user for development
    this.currentUserSubject.next(this.mockUsers[0]);
  }

  // TODO: Replace with Firebase Authentication
  async login(email: string, password: string): Promise<User> {
    // Mock login - find user by email
    const user = this.mockUsers.find((u) => u.email === email);
    if (user) {
      this.currentUserSubject.next(user);
      return user;
    }
    throw new Error('Invalid credentials');
  }

  async logout(): Promise<void> {
    this.currentUserSubject.next(null);
  }

  async register(email: string, password: string, name: string): Promise<User> {
    // Mock registration
    const newUser = new UserModel(
      Date.now().toString(),
      email,
      name,
      [UserRole.PLAYER],
      new Date(),
      new Date()
    );
    this.mockUsers.push(newUser);
    this.currentUserSubject.next(newUser);
    return newUser;
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  isAuthenticated(): boolean {
    return this.currentUserSubject.value !== null;
  }

  hasRole(role: UserRole): boolean {
    const user = this.getCurrentUser();
    return user ? (user as UserModel).hasRole(role) : false;
  }

  canManageTeam(): boolean {
    const user = this.getCurrentUser();
    return user ? (user as UserModel).canManageTeam() : false;
  }

  canManageLineup(): boolean {
    const user = this.getCurrentUser();
    return user ? (user as UserModel).canManageLineup() : false;
  }
}
