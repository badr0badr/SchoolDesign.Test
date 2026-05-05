import { DOCUMENT } from '@angular/common';
import { Get5BehaviorView } from './../../../../Interface/dashboard';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { IdNumberNameView, IdStringNameView } from 'src/app/Interface/score';
import { DashboardService } from 'src/app/Services/dashboard.service';
import { ScoreService } from 'src/app/Services/score.service';
import { ShareService } from 'src/app/Services/share.service';
import { HelperService } from 'src/app/Services/helper.service';
import { AbsentService } from 'src/app/Services/absent.service';

@Component({
  selector: 'app-behavior5',
  templateUrl: './behavior5.component.html',
  styleUrls: ['./behavior5.component.css']
})
export class Behavior5Component implements OnInit, OnDestroy {
  constructor(private _Share: ShareService, private _AbsentService: AbsentService,
    private _HelperService:HelperService, @Inject(DOCUMENT) private document: Document) { }
  Months: IdNumberNameView[] = [
    { id: 1, name: 'يناير' },
    { id: 2, name: 'فبراير' },
    { id: 3, name: 'مارس' },
    { id: 4, name: 'ابريل' },
    { id: 5, name: 'مايو' },
    { id: 6, name: 'يونيو' },
    { id: 7, name: 'يوليو' },
    { id: 8, name: 'اغسطس' },
    { id: 9, name: 'سبتمبر' },
    { id: 10, name: 'اكتوبر' },
    { id: 11, name: 'نوفمبر' },
    { id: 12, name: 'ديسمبر' }
  ];
  Years: IdNumberNameView[] = [
    { id: 2025, name: '2025' },
    { id: 2026, name: '2026' },
    { id: 2027, name: '2027' },
    { id: 2028, name: '2028' },
    { id: 2029, name: '2029' },
    { id: 2030, name: '2030' }
  ];
  private desiredBodyWidth = '2000px';
  Absent: Get5BehaviorView = undefined!;
  ClassIds: IdNumberNameView[] = [];
  ClassId: number = 0;
  Month: number = 0;
  Year: number = 0;
  private subscription1: Subscription = new Subscription();
  Userdata: User = {} as User;
  apierror: string = '';
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetClasses();
  }
  ngOnDestroy(): void {
    this.document.body.style.width = '';
    this.document.body.style.overflowX = '';
  }
  GetClasses() {
    this._Share.changeisloading(true);
    let SendData = { request: this.Userdata.schoolId, token: this.Userdata.token } as SendData;
    this._HelperService.GetClasses(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.ClassIds = response;
          this._Share.changeisloading(false);
          this.apierror = '';
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
  GetAbssent() {
    this._Share.changeisloading(true);
    let SendData = {
      request: {
        month: this.Month,
        classId: this.ClassId,
        year: this.Year
      }, token: this.Userdata.token
    } as SendData;
    this._AbsentService.Get5Behavior(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.Absent = response;
          this.document.body.style.width = this.desiredBodyWidth;
          this.document.body.style.overflowX = 'auto';
          this._Share.changeisloading(false);
          this.apierror = '';
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
}
