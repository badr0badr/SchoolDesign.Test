import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { ResponseDataView, SendData } from '../Interface/data';
import { Observable } from 'rxjs';
import { FinishClassDashDataView, StudentForClassView } from '../Interface/teacher';
import { GetAllAverageMonthReport, GetAverageReport, GetMonthlyReport, GetWeeklyReport, VacationView } from '../Interface/dashboard';
import { IdNumberNameView } from '../Interface/score';
@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private BaseUrl = environment.API_BASE_URL;
  private header = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` });
  constructor(private _HttpClient: HttpClient) { }
  FinishClassDashData(data: SendData): Observable<FinishClassDashDataView> {
    return this._HttpClient.post<FinishClassDashDataView>(`${this.BaseUrl}/api/Dashboard/FinishClassDashData`, data, { headers: this.header });
  }
  FinishTeacherClassDashData(data: SendData): Observable<FinishClassDashDataView> {
    return this._HttpClient.post<FinishClassDashDataView>(`${this.BaseUrl}/api/Dashboard/FinishTeacherClassDashData`, data, { headers: this.header });
  }
  GetWeeklyReport(data: SendData): Observable<GetWeeklyReport> {
    return this._HttpClient.post<GetWeeklyReport>(`${this.BaseUrl}/api/Dashboard/GetWeeklyReport`, data, { headers: this.header });
  }
  GetMonthlyReport(data: SendData): Observable<GetMonthlyReport> {
    return this._HttpClient.post<GetMonthlyReport>(`${this.BaseUrl}/api/Dashboard/GetMonthlyReport`, data, { headers: this.header });
  }
  GetAverageReport(data: SendData): Observable<GetAverageReport> {
    return this._HttpClient.post<GetAverageReport>(`${this.BaseUrl}/api/Dashboard/GetAverageReport`, data, { headers: this.header });
  }
  GetStudentMonthlyReport(data: SendData): Observable<any> {
    return this._HttpClient.post<any>(`${this.BaseUrl}/api/Dashboard/GetStudentMonthlyReport`, data, { headers: this.header });
  }
  GetAdminVacation(): Observable<VacationView[]> {
    return this._HttpClient.post<VacationView[]>(`${this.BaseUrl}/api/Dashboard/GetAdminVacation`, {}, { headers: this.header });
  }
  GetSchoolVacation(data: SendData): Observable<VacationView[]> {
    return this._HttpClient.post<VacationView[]>(`${this.BaseUrl}/api/Dashboard/GetSchoolVacation`, data, { headers: this.header });
  }
  DeleteAdminVacation(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Dashboard/DeleteAdminVacation`, data, { headers: this.header });
  }
  DeleteSchoolVacation(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Dashboard/DeleteSchoolVacation`, data, { headers: this.header });
  }
  AddAdminVacation(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Dashboard/AddAdminVacation`, data, { headers: this.header });
  }
  AddSchoolVacation(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Dashboard/AddSchoolVacation`, data, { headers: this.header });
  }
  GetAllAverageMonthReportData(data: SendData): Observable<GetAllAverageMonthReport> {
    return this._HttpClient.post<GetAllAverageMonthReport>(`${this.BaseUrl}/api/Dashboard/GetAllAverageMonthReportData`, data, { headers: this.header });
  }
}
