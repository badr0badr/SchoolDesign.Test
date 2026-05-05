import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ProfileView, User, UserClaims } from '../Interface/auth';
import { jwtDecode } from 'jwt-decode';
import { ResponseDataView, SendData } from '../Interface/data';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private BaseUrl = environment.API_BASE_URL;
  private header = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` });
  constructor(private _HttpClient: HttpClient, private router: Router) {
  }
  DecodeUser(token: string): UserClaims {
    let usertoken = JSON.stringify(token);
    let decodetoken: any = jwtDecode(usertoken);
    let Claims: UserClaims = {
      id: decodetoken['id'] as string,
      role: decodetoken['role'] as string
    };
    return Claims;
  }
  logout() {
    localStorage.removeItem('token');
    this.router.navigateByUrl('/login');
  }

  loginUser(data: SendData): Observable<User> {
    return this._HttpClient.post<User>(`${this.BaseUrl}/api/Auth/TeacherLogin`, data, { headers: this.header });
  }
  Signin(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Auth/Signin`, data, { headers: this.header });
  }
  TeacherDataByToken(data: SendData): Observable<User> {
    return this._HttpClient.post<User>(`${this.BaseUrl}/api/Auth/TeacherDataByToken`, data, { headers: this.header });
  }
  GetProfile(data: SendData): Observable<ProfileView> {
    return this._HttpClient.post<ProfileView>(`${this.BaseUrl}/api/Auth/GetProfile`, data, { headers: this.header });
  }





}