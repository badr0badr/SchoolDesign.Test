import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { MonitotExamGradesDataDetails, MonitotGradesDataDetails, MonitotGradesDetails, ResponseDataView, SendData } from '../Interface/data';
import { Observable } from 'rxjs';
import { Get5BehaviorView } from '../Interface/dashboard';

@Injectable({
  providedIn: 'root'
})
export class TekStaticsService {
  private BaseUrl = environment.API_BASE_URL;
  private header = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` });
  constructor(private _HttpClient: HttpClient, private router: Router) { }

  GetClassSheets(data: SendData): Observable<any> {
    return this._HttpClient.post<any>(`${this.BaseUrl}/api/TekStatics/GetClassSheets`, data, { headers: this.header });
  }
  Get5Behavior(data: SendData): Observable<Get5BehaviorView> {
    return this._HttpClient.post<Get5BehaviorView>(`${this.BaseUrl}/api/TekStatics/Get5Behavior`, data, { headers: this.header });
  }
  // مراجعه الرصد
  GetMonitorGrades(data: SendData): Observable<MonitotGradesDetails> {
    return this._HttpClient.post<MonitotGradesDetails>(`${this.BaseUrl}/api/TekStatics/MonitorGrades`, data, { headers: this.header });
  }
  MonitorGradesData(data: SendData): Observable<MonitotGradesDataDetails> {
    return this._HttpClient.post<MonitotGradesDataDetails>(`${this.BaseUrl}/api/TekStatics/MonitorGradesData`, data, { headers: this.header });
  }
  RestMonitorGrades(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/TekStatics/RestMonitorGrades`, data, { headers: this.header });
  }
  ConfirmMonitorGrades(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/TekStatics/ConfirmMonitorGrades`, data, { headers: this.header });
  }




  GetMonitorExamGrades(data: SendData): Observable<MonitotGradesDetails> {
    return this._HttpClient.post<MonitotGradesDetails>(`${this.BaseUrl}/api/TekStatics/GetMonitorExamGrades`, data, { headers: this.header });
  }
  MonitorExamGradesData(data: SendData): Observable<MonitotExamGradesDataDetails> {
    return this._HttpClient.post<MonitotExamGradesDataDetails>(`${this.BaseUrl}/api/TekStatics/MonitorExamGradesData`, data, { headers: this.header });
  }
  RestMonitorExamGrades(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/TekStatics/RestMonitorExamGrades`, data, { headers: this.header });
  }
  ConfirmMonitorExamGrades(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/TekStatics/ConfirmMonitorExamGrades`, data, { headers: this.header });
  }
}

