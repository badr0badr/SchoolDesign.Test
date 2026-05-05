import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { ResponseDataView, SendData } from '../Interface/data';
import { Observable } from 'rxjs';
import { AdvErrorResponce, CertificateSettingData, GetAvrageView, GetAvrageViewDetails, PreparingExam } from '../Interface/teacher';
import { StudentScoreData } from '../Interface/score';

@Injectable({
  providedIn: 'root'
})
export class ReportsService {

  private BaseUrl = environment.API_BASE_URL;
  private header = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` });
  constructor(private _HttpClient: HttpClient, private Router: Router) { }


  GetAvrageView(data: SendData): Observable<GetAvrageView> {
    return this._HttpClient.post<GetAvrageView>(`${this.BaseUrl}/api/Reports/GetAvrageView`, data, { headers: this.header });
  }
  GetAverageForClass(data: SendData): Observable<StudentScoreData> {
    return this._HttpClient.post<StudentScoreData>(`${this.BaseUrl}/api/Reports/GetAverageForClass`, data, { headers: this.header });
  }

  GetClassAvrageView(data: SendData): Observable<GetAvrageViewDetails> {
    return this._HttpClient.post<GetAvrageViewDetails>(`${this.BaseUrl}/api/Reports/GetClassAvrageView`, data, { headers: this.header });
  }



  GetCertificateSettings(data: SendData): Observable<CertificateSettingData[]> {
    return this._HttpClient.post<CertificateSettingData[]>(`${this.BaseUrl}/api/Reports/GetCertificateSettings`, data, { headers: this.header });
  }
  StartExamSave(data: SendData): Observable<AdvErrorResponce> {
    return this._HttpClient.post<AdvErrorResponce>(`${this.BaseUrl}/api/Reports/StartExamSave`, data, { headers: this.header });
  }
  DeleteCertificateSetting(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Reports/DeleteCertificateSetting`, data, { headers: this.header });
  }
  AddCertificateSetting(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Reports/AddCertificateSetting`, data, { headers: this.header });
  }
  //preparing-exam
  PreparingExam(data: SendData): Observable<PreparingExam> {
    return this._HttpClient.post<PreparingExam>(`${this.BaseUrl}/api/Reports/PreparingExam`, data, { headers: this.header });
  }
  CreateCertificate(data: SendData): Observable<AdvErrorResponce> {
    return this._HttpClient.post<AdvErrorResponce>(`${this.BaseUrl}/api/Reports/CreateCertificate`, data, { headers: this.header });
  }
}
