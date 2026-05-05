import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { ResponseDataView, SendData } from '../Interface/data';
import { Observable } from 'rxjs';
import { DailySuperView, IdNumberNameView, IdStringNameView, SchoolSharePowerview, TeacherTitleView } from '../Interface/score';
import { ClassShareForSubject, SubjectClassShareView, SubjectMapDetails, TitleShareViewData } from '../Interface/teacher';


@Injectable({
  providedIn: 'root'
})

export class SupervisorService {
  private BaseUrl = environment.API_BASE_URL;
  private header = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` });
  constructor(private _HttpClient: HttpClient, private router: Router) { }

  GetTeachers(data: SendData): Observable<IdNumberNameView[]> {
    return this._HttpClient.post<IdNumberNameView[]>(`${this.BaseUrl}/api/Supervisor/GetTeachers`, data, { headers: this.header });
  }
  GetAllTeacherTitles(): Observable<TeacherTitleView[]> {
    return this._HttpClient.post<TeacherTitleView[]>(`${this.BaseUrl}/api/Supervisor/GetAllTeacherTitles`, {}, { headers: this.header });
  }
ModifySupervision(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Supervisor/ModifySupervision`, data, { headers: this.header });
  }
  GeneralSupervision(data: SendData): Observable<IdStringNameView[]> {
    return this._HttpClient.post<IdStringNameView[]>(`${this.BaseUrl}/api/Supervisor/GeneralSupervision`, data, { headers: this.header });
  }
  DailySupervision(data: SendData): Observable<DailySuperView[]> {
    return this._HttpClient.post<DailySuperView[]>(`${this.BaseUrl}/api/Supervisor/DailySupervision`, data, { headers: this.header });
  }
  SchoolSharePower(data: SendData): Observable<SchoolSharePowerview> {
    return this._HttpClient.post<SchoolSharePowerview>(`${this.BaseUrl}/api/Supervisor/SchoolSharePower`, data, { headers: this.header });
  }
SubjectMap(data: SendData): Observable<SubjectMapDetails> {
    return this._HttpClient.post<SubjectMapDetails>(`${this.BaseUrl}/api/Supervisor/SubjectMap`, data, { headers: this.header });
  }
  ClassShareForSubject(data: SendData): Observable<ClassShareForSubject> {
    return this._HttpClient.post<ClassShareForSubject>(`${this.BaseUrl}/api/Supervisor/ClassShareForSubject`, data, { headers: this.header });
  }
  TitlesShare(data: SendData): Observable<TitleShareViewData> {
    return this._HttpClient.post<TitleShareViewData>(`${this.BaseUrl}/api/Supervisor/TitlesShare`, data, { headers: this.header });
  }
GetSubjectShareForClass(data: SendData): Observable<SubjectClassShareView> {
    return this._HttpClient.post<SubjectClassShareView>(`${this.BaseUrl}/api/Supervisor/GetSubjectShareForClass`, data, { headers: this.header });
  }
  AddOrUpdateClassSubjectShare(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Supervisor/AddOrUpdateClassSubjectShare`, data, { headers: this.header });
  }
}