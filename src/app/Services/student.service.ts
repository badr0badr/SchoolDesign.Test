import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { ResponseDataView, SendData } from '../Interface/data';
import { Observable } from 'rxjs';
import { ClassStudentsView, GetAllStudentStaticsSchoolData } from '../Interface/score';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private BaseUrl = environment.API_BASE_URL;
  private header = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` });
  constructor(private _HttpClient: HttpClient, private router: Router) { }
  AddStudent(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Student/AddStudent`, data, { headers: this.header });
  }
  AddStudentRange(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Student/AddStudentRange`, data, { headers: this.header });
  }
  GetClassStudents(data: SendData): Observable<ClassStudentsView[]> {
    return this._HttpClient.post<ClassStudentsView[]>(`${this.BaseUrl}/api/Student/GetClassStudents`, data, { headers: this.header });
  }
    EditStudent(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Student/EditStudent`, data, { headers: this.header });
  }
    EditStudentRange(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Student/EditStudentRange`, data, { headers: this.header });
  }
    EditStudentClass(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Student/EditStudentClass`, data, { headers: this.header });
  }
  EditStudentAbsentDays(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Student/EditStudentAbsentDays`, data, { headers: this.header });
  }
  DeleteClass(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Student/DeleteClass`, data, { headers: this.header });
  }
  DeleteStudent(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Student/DeleteStudent`, data, { headers: this.header });
  }
  GetAllStudentStatics(data: SendData): Observable<GetAllStudentStaticsSchoolData> {
    return this._HttpClient.post<GetAllStudentStaticsSchoolData>(`${this.BaseUrl}/api/Student/GetAllStudentStatics`, data, { headers: this.header });
  }
  
}
