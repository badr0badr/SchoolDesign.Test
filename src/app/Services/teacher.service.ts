import { Injectable } from '@angular/core';
import {  ResponseDataView, SendData } from '../Interface/data';
import { Observable } from 'rxjs';
import { Users } from '../Interface/auth';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { AssignTeacherView, Role, StudentForClassView } from '../Interface/teacher';
import { IdNumberNameView, IdStringNameView } from '../Interface/score';

@Injectable({
  providedIn: 'root'
})
export class TeacherService {
  private BaseUrl = environment.API_BASE_URL;
  private header = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` });
  constructor(private _HttpClient: HttpClient, private router: Router) { }
  
  GetTeachers(data: SendData): Observable<Users[]> {
    return this._HttpClient.post<Users[]>(`${this.BaseUrl}/api/Teacher/GetTeachers`, data , { headers: this.header });
  }
  GetPA(data: SendData): Observable<{id:number,name:string}[]> {
    return this._HttpClient.post<{id:number,name:string}[]>(`${this.BaseUrl}/api/Teacher/GetPA`, data, { headers: this.header });
  }
  DeletePA(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Teacher/DeletePA`, data, { headers: this.header });
  }
  GetTeacherSubjects(data: SendData): Observable<string[]> {
    return this._HttpClient.post<string[]>(`${this.BaseUrl}/api/Teacher/GetTeacherSubjects`, data, { headers: this.header });
  }
  GetStudentForClass(data: SendData): Observable<StudentForClassView[]> {
    return this._HttpClient.post<StudentForClassView[]>(`${this.BaseUrl}/api/Teacher/GetStudentForClass`, data, { headers: this.header });
  }
  DeleteTeacher(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Teacher/DeleteTeacher`, data, { headers: this.header });
  }
  EditTeacher(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Teacher/EditTeacher`, data, { headers: this.header });
  }
  AssignTeacherToClass(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Teacher/AssignTeacherToClass`, data, { headers: this.header });
  }
  AddTeacher(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Teacher/AddTeacher`, data, { headers: this.header });
  }
  GetRolesForSchool(): Observable<IdNumberNameView[]> {
    return this._HttpClient.get<IdNumberNameView[]>(`${this.BaseUrl}/api/Helper/GetRoles`, { headers: this.header });
  }
  AddPA(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Teacher/AddPA`, data, { headers: this.header });
  }
  AddSubject(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Teacher/AddSubject`, data, { headers: this.header });
  }
  AddClass(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Teacher/AddClass`, data, { headers: this.header });
  }
  GetSubjects(): Observable<IdNumberNameView[]> {
    return this._HttpClient.post<IdNumberNameView[]>(`${this.BaseUrl}/api/Teacher/GetSubjects`, {}, { headers: this.header });
  }
  GetAssignTeacher(data: SendData): Observable<AssignTeacherView[]> {
    return this._HttpClient.post<AssignTeacherView[]>(`${this.BaseUrl}/api/Teacher/GetAssignTeacher`, data, { headers: this.header });
  }
  GetUnAssignClasses(data: SendData): Observable<IdNumberNameView[]> {
    return this._HttpClient.post<IdNumberNameView[]>(`${this.BaseUrl}/api/Teacher/GetUnAssignClasses`, data, { headers: this.header });
  }
  DeleteAssign(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Teacher/DeleteAssign`, data, { headers: this.header });
  }
  CheckManagement(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Teacher/CheckManagement`, data, { headers: this.header });
  }
  ResetPassword(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Teacher/ResetPassword`, data, { headers: this.header });
  }
  GetAllWorkers(data: SendData): Observable<Users[]> {
    return this._HttpClient.post<Users[]>(`${this.BaseUrl}/api/Teacher/GetAllWorkers`, data, { headers: this.header });
  }
  GetSuperSubjects(data: SendData): Observable<IdNumberNameView[]> {
    return this._HttpClient.post<IdNumberNameView[]>(`${this.BaseUrl}/api/Teacher/GetSuperSubjects`, data, { headers: this.header });
  }
  AddSuperSubjects(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Teacher/AddSuperSubjects`, data, { headers: this.header });
  }
  DeleteSuperSubjects(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Teacher/DeleteSuperSubjects`, data, { headers: this.header });
  }
  ChangeSupervisor(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Teacher/ChangeSupervisor`, data, { headers: this.header });
  }
  GetNonSupervisors(data: SendData): Observable<IdNumberNameView[]> {
    return this._HttpClient.post<IdNumberNameView[]>(`${this.BaseUrl}/api/Teacher/GetNonSupervisors`, data, { headers: this.header });
  }
  GetSupervisors(data: SendData): Observable<IdNumberNameView[]> {
    return this._HttpClient.post<IdNumberNameView[]>(`${this.BaseUrl}/api/Teacher/GetSupervisors`, data, { headers: this.header });
  }
  SpeareSubjects(data: SendData): Observable<IdNumberNameView[]> {
    return this._HttpClient.post<IdNumberNameView[]>(`${this.BaseUrl}/api/Teacher/SpeareSubjects`, data, { headers: this.header });
  }

GetQualityControlTeacherName(data: SendData): Observable<any> {
    return this._HttpClient.post<any>(`${this.BaseUrl}/api/Teacher/GetQualityControlTeacherName`, data, { headers: this.header });
  }

  ChangeQualityControl(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Teacher/ChangeQualityControl`, data, { headers: this.header });
  }


//
//
  //  addTeacher(data: AddTeacher): Observable<any> {
  //   return this._HttpClient.post(`${this.BaseUrl}/api/Teacher/AddTeacher`, data , { headers: this.header });
  //  }

  // getRoles(): Observable<IdNumberNameView[]> {
  //   return this._HttpClient.post<IdNumberNameView[]>(`${this.BaseUrl}/api/Helper/GetRoles`, {}, { headers: this.header });
  // }





}
