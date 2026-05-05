import { Component, ElementRef, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { IdNumberNameView } from 'src/app/Interface/score';
import { HelperService } from 'src/app/Services/helper.service';
import { ScoreService } from 'src/app/Services/score.service';
import { ShareService } from 'src/app/Services/share.service';
import {  MonitotGradesDetails, SendData } from 'src/app/Interface/data';

@Component({
  selector: 'app-grade-review',
  templateUrl: './grade-review.component.html',
  styleUrls: ['./grade-review.component.css']
})
export class GradeReviewComponent {
 private _TekStaticsService: any;

  constructor(private _Share: ShareService, private _HelperService: HelperService, private _ScoreService: ScoreService) { }
    MonitorData: MonitotGradesDetails = { subjects: [], classes: [] };
 Month: number = 0;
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

    apierror: string = '';
 WeekId: number = 0;
  WeekIds: IdNumberNameView[] = [];
   Userdata: User = {} as User;

//
public SelectedStageName: string = '';
  public SelectedClassName: string = '';
  public showClassesTable: boolean = false;
  public showStudentsTable: boolean = false;
  public StagesData: any[] = []; // المصفوفة اللي بتلف عليها في أول جدول
  public StudentsList: any[] = []; // مصفوفة الطلاب

//


    private subscription1: Subscription = new Subscription();
    @ViewChild('targetElement') target!: ElementRef;
    ngOnInit(): void {
      this.subscription1 = this._Share.UserData.subscribe((section) => {
        this.Userdata = section;
      });
    }
      GetWeeksForMonth() {
    this._Share.changeisloading(true);
    let SendData = { request: this.Month, token: this.Userdata.token } as SendData;
    this._HelperService.GetWeeks(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.WeekIds = response;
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

    IsClassExist() {
    this._Share.changeisloading(true);
    let savedata = {
      month: this.Month,
      weekId: this.WeekId,
      // teacherClassesId: this.TeacherClassesId.id
    };
    let SendData = { request: savedata, token: this.Userdata.token } as SendData;
    this._ScoreService.IsClassExist(SendData).subscribe({
      next: (response) => {
        if (response) {
          if (response.status === 200) {
            this.apierror = '';
          }
          else {
            this.apierror = response.message;
          }
          this._Share.changeisloading(false);
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
  

//
ShowClasses(stage: any) {
    this.SelectedStageName = stage.stageName;
    this.showClassesTable = true; // ده بيخلي جدول الفصول يظهر تحت
    this.showStudentsTable = false; // بنخفي جدول الطلاب القديم لو موجود
}

ShowStudents(cls: any) {
    this.SelectedClassName = cls.className;
    this.showStudentsTable = true; // ده بيخلي جدول الطلاب يظهر تحت خالص
}
//



}
