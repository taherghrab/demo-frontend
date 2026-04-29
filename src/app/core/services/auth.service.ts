import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private api = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  // 🔐 LOGIN
  login(data: any) {
    return this.http.post(`${this.api}/login`, data, { responseType: 'text' });
  }
  register(data: any) {
    return this.http.post(`${this.api}/register`, data);
  }

  // 💾 SAVE TOKEN
  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  // 📤 GET TOKEN
  getToken() {
    return localStorage.getItem('token');
  }

  // 🚪 LOGOUT
  logout() {
    localStorage.removeItem('token');
  }

  // 👤 GET ROLE FROM TOKEN
  getRole(): string | null {
    const token = this.getToken();
    if (!token) return null;

    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.role;
  }

  // 🔎 CHECK LOGIN
  isLoggedIn(): boolean {
    return !!this.getToken();
  }
 getUsername(): string {
  const token = localStorage.getItem('token');
  if (!token) return '';
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const email = payload.sub || payload.email || payload.username || '';
    // extract name before @
    return email.split('@')[0];
  } catch {
    return '';
  }
}
}