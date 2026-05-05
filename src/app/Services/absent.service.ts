import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { ResponseDataView, SendData } from '../Interface/data';
import { Observable } from 'rxjs';
import { AbsentDataView, ExamAbsentData, GetAllAbsentDataView, MainAllAbsentView, StudentAbsentData } from '../Interface/score';

@Injectable({
  providedIn: 'root'
})
export class AbsentService {

  private BaseUrl = environment.API_BASE_URL;
  private header = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` });
  constructor(private _HttpClient: HttpClient) { }

  IsAbsentClassExist(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Absent/IsAbsentClassExist`, data, { headers: this.header });
  }
  GetStudentAbsent(data: SendData): Observable<StudentAbsentData[]> {
    return this._HttpClient.post<StudentAbsentData[]>(`${this.BaseUrl}/api/Absent/GetStudentAbsent`, data, { headers: this.header });
  }
  SaveAbsentStudents(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Absent/SaveAbsentStudents`, data, { headers: this.header });
  }
  DeleteAbsent(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Absent/DeleteAbsent`, data, { headers: this.header });
  }
  GetAllAbsentView(data: SendData): Observable<MainAllAbsentView> {
    return this._HttpClient.post<MainAllAbsentView>(`${this.BaseUrl}/api/Absent/GetAllAbsentView`, data, { headers: this.header });
  }
  GetAllAbsentViewData(data: SendData): Observable<GetAllAbsentDataView[]> {
    return this._HttpClient.post<GetAllAbsentDataView[]>(`${this.BaseUrl}/api/Absent/GetAllAbsentViewData`, data, { headers: this.header });
  }
    GetTeacherAbsentViewData(data: SendData): Observable<GetAllAbsentDataView[]> {
    return this._HttpClient.post<GetAllAbsentDataView[]>(`${this.BaseUrl}/api/Absent/GetTeacherAbsentViewData`, data, { headers: this.header });
  }
  GetAbsentViewById(data: SendData): Observable<AbsentDataView[]> {
    return this._HttpClient.post<AbsentDataView[]>(`${this.BaseUrl}/api/Absent/GetAbsentViewById`, data, { headers: this.header });
  }
  SaveResetAbsentData(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Absent/SaveResetAbsentData`, data, { headers: this.header });
  }
  Get5Behavior(data: SendData): Observable<any> {
    return this._HttpClient.post<any>(`${this.BaseUrl}/api/Absent/Get5Behavior`, data, { headers: this.header });
  }
  GetExamAbsentData(data: SendData): Observable<ExamAbsentData> {
    return this._HttpClient.post<ExamAbsentData>(`${this.BaseUrl}/api/Absent/GetExamAbsentData`, data, { headers: this.header });
  }
  GetStudentExamAbsent(data: SendData): Observable<StudentAbsentData[]> {
    return this._HttpClient.post<StudentAbsentData[]>(`${this.BaseUrl}/api/Absent/GetStudentExamAbsent`, data, { headers: this.header });
  }
  SaveAbsentStudentsExam(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Absent/SaveAbsentStudentsExam`, data, { headers: this.header });
  }
}
