import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ResponseDataView, SendData } from '../Interface/data';
import { ClassExamData, ScoreForPreAbsentData, StudentScoreData } from '../Interface/score';

@Injectable({
  providedIn: 'root'
})
export class ScoreService {

  private BaseUrl = environment.API_BASE_URL;
    private header = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` });
    constructor(private _HttpClient: HttpClient) { }
    AddScores(data: SendData): Observable<ResponseDataView> {
      return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Score/AddScores`, data, { headers: this.header });
    }
    AddExamScores(data: SendData): Observable<ResponseDataView> {
      return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Score/AddExamScores`, data, { headers: this.header });
    }
    IsClassExist(data: SendData): Observable<ResponseDataView> {
      return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Score/IsClassExist`, data, { headers: this.header });
    }
    IsClassExamExist(data: SendData): Observable<ClassExamData> {
      return this._HttpClient.post<ClassExamData>(`${this.BaseUrl}/api/Score/IsClassExamExist`, data, { headers: this.header });
    }
    GetStudentForClassScore(data: SendData): Observable<StudentScoreData[]> {
      return this._HttpClient.post<StudentScoreData[]>(`${this.BaseUrl}/api/Score/GetStudentForClassScore`, data, { headers: this.header });
    }
    AddEditScores(data: SendData): Observable<ResponseDataView> {
      return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Score/AddEditScores`, data, { headers: this.header });
    }
    EditStudentScore(data: SendData): Observable<ResponseDataView> {
      return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Score/EditStudentScore`, data, { headers: this.header });
    }
    ScoreForPreAbsent(data: SendData): Observable<ScoreForPreAbsentData[]> {
      return this._HttpClient.post<ScoreForPreAbsentData[]>(`${this.BaseUrl}/api/Score/ScoreForPreAbsent`, data, { headers: this.header });
    }







GetAverageForClassReports(data: SendData): Observable<StudentScoreData> {
      return this._HttpClient.post<StudentScoreData>(`${this.BaseUrl}/api/Reports/GetAverageForClass`, data, { headers: this.header });
    }

    
}