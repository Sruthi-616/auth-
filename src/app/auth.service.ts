import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private tokenKey = 'auth_token';
  private usersKey = 'users_data'; // to store all users in localStorage

  private users = [
    { username: 'sruthi', password: '12345'},
    { username: 'admin', password: 'admin123'},
    { username: 'test', password: 'test123'}
  ];
  constructor() { }
  login(username: string, password: string): boolean {
    const user = this.users.find(u => u.username === username && u.password === password);

    if (user) {
      // ✅ Generate a fake token (in real apps, backend sends this)
      const fakeToken = btoa(`${username}:${new Date().getTime()}`);
      localStorage.setItem(this.tokenKey, fakeToken);
      localStorage.setItem('loggedUser', username);
      return true;
    }
    return false;
  }
  register(username: string, password: string): boolean {
    const exists = this.users.some(u => u.username === username);

    if (exists) {
      return false; // Username already exists
    }

    const newUser = { username, password};
    this.users.push(newUser);
    localStorage.setItem(this.usersKey, JSON.stringify(this.users));
    return true;
  }
  updatePassword(username: string, newPassword: string): boolean {
    const user = this.users.find(u => u.username === username);
    if (!user) return false;

    user.password = newPassword;
    localStorage.setItem(this.usersKey, JSON.stringify(this.users));
    return true;
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getUsername(): string | null {
    return localStorage.getItem('loggedUser');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem('loggedUser');
  }
}
