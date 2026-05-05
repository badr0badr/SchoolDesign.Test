import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { ResponseDataView, SendData } from '../Interface/data';
import { Observable } from 'rxjs';
import { IdNumberNameView, StudentMirror } from '../Interface/score';

@Injectable({
  providedIn: 'root'
})
export class ControlService {
  private BaseUrl = environment.API_BASE_URL;
  private header = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` });
  constructor(private _HttpClient: HttpClient) { }

  AddToControl(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Control/AddToControl`, data, { headers: this.header });
  }
  MerrorData(data: SendData): Observable<StudentMirror[]> {
    return this._HttpClient.post<StudentMirror[]>(`${this.BaseUrl}/api/Control/MerrorData`, data, { headers: this.header });
  }

}
