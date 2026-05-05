import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { AllAbsentView, GetAllAbsentDataView, PIVOT_ROW } from 'src/app/Interface/score';
import { AbsentService } from 'src/app/Services/absent.service';
import { HelperService } from 'src/app/Services/helper.service';
import { ScoreService } from 'src/app/Services/score.service';
import { ShareService } from 'src/app/Services/share.service';

@Component({
  selector: 'app-sub-absentstudents',
  templateUrl: './sub-absentstudents.component.html',
  // templateUrl: './sub-absentstudents.component.html',
  styleUrls: ['./sub-absentstudents.component.css']
})
export class SubAbsentstudentsComponent {
  constructor(private _Share: ShareService, private _AbsentService: AbsentService) { }
  private subscription1: Subscription = new Subscription();
  Userdata: User = {} as User;
  apierror: string = '';
  AbsentData: { studentName: string, isExist: boolean }[] = [];
  ClassId: number = 0;
  Lesson:string='';
  public allLessonsData: GetAllAbsentDataView[] = [];
  public pivotedData: PIVOT_ROW[] = [];
  public lessonHeaders: string[] = [];
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetAllAbsentViewData();
  }
  GetAllAbsentViewData() {
    this.allLessonsData = [];
    this._Share.changeisloading(true);
    let SendData = { request: {
      schoolId: this.Userdata.schoolId
    }, token: this.Userdata.token};
    this._AbsentService.GetAllAbsentViewData(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.allLessonsData = response;
          this.transformDataForPivot();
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
  ShowAbsentData(id: number, classid: number,lesson:string) {
    if (id == 0) {
      this.apierror = 'لم يتم تسجيل بيانات الغياب لهذا الصف';
      return;
    }
    this.ClassId = classid;
    this.Lesson=lesson;
    this.AbsentData = [];
    this._Share.changeisloading(true);
    let SendData = { request: id, token: this.Userdata.token };
    this._AbsentService.GetAbsentViewById(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.AbsentData = response;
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
  CloseView() {
    this.AbsentData = [];
  }
  transformDataForPivot(): void {
    if (!this.allLessonsData || this.allLessonsData.length === 0) {
      return;
    }
    // 1. Get the list of all lesson numbers for column headers
    this.lessonHeaders = this.allLessonsData.map(group => group.lessonNumber);
    // 2. Iterate through the records of the first lesson group to establish rows
    const firstGroupData = this.allLessonsData[0].data;
    this.pivotedData = firstGroupData.map((record, rowIndex) => {
      // Create a new pivot row for each ClassId
      const pivotRow: PIVOT_ROW = {
        classId: record.classId,
        classFullId: record.classFullId,
        records: []
      };
      // 3. Populate records from ALL lesson groups for this row index
      this.allLessonsData.forEach(lessonGroup => {
        const correspondingRecord = lessonGroup.data[rowIndex];
        pivotRow.records.push({
          lessonNumber: lessonGroup.lessonNumber, // Technically not needed here, but helpful for debugging
          teacherName: correspondingRecord.teacherName,
          absent: correspondingRecord.absent,
          classId: correspondingRecord.classId,
          id: correspondingRecord.id,
          lesson: rowIndex+1,
          classFullId: correspondingRecord.classFullId
        });
      });
      return pivotRow;
    });
  }
}