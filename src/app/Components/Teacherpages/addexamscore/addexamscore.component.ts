import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { IdNumberNameView, StudentScoreData } from 'src/app/Interface/score';
import { TeacherClassesView } from 'src/app/Interface/teacher';
import { HelperService } from 'src/app/Services/helper.service';
import { ScoreService } from 'src/app/Services/score.service';
import { ShareService } from 'src/app/Services/share.service';
import { TeacherService } from 'src/app/Services/teacher.service';

@Component({
  selector: 'app-addexamscore',
  templateUrl: './addexamscore.component.html',
  styleUrls: ['./addexamscore.component.css']
})
export class AddexamscoreComponent {
  TeacherClassesIds: TeacherClassesView[] = [];
  TeacherClassesId: TeacherClassesView = { id: 0, classFullId: '', classId: 0, subjectId: 0, subjectName: '', level: 0 }
  TCID: number = 0;
  Month: number = 0;
  VAlert: boolean = false;
  VAlert2: boolean = false;
  IsForAll: boolean = false;
  StudentIndex: number = 0;
  MonthName: string = '';
  apierror: string = '';
  Review: number = undefined!;
  IsValid: boolean = false;
  IsValidR: boolean = false;
  studentId: number = 0;
  Students: StudentScoreData[] = [];
  constructor(private _Share: ShareService, private _HelperService: HelperService, private _ScoreService: ScoreService) { }
  private subscription1: Subscription = new Subscription();
  Userdata: User = {} as User;
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetClasses(this.Userdata.id);
  }
  IsAll() {
    this.Review = 0;
    this.ChangeIsValid();
  }
  changestudentIndex() {
    this.StudentIndex = this.Students.findIndex(p => p.id == this.studentId);
  }
  ChangeIsValid() {
    if (this.IsValidR)
      this.IsValid = true;
    else
      this.IsValid = false;
  }
  ValidateReview() {
    if (this.Review >= 0 && this.Review <= 15)
      this.IsValidR = true;
    else
      this.IsValidR = false;
    this.ChangeIsValid();
  }
  changeTC() {
    let index = this.TeacherClassesIds.findIndex(p => p.id == this.TCID);
    if (index > -1) {
      this.TeacherClassesId.id = this.TeacherClassesIds[index].id;
      this.TeacherClassesId.classId = this.TeacherClassesIds[index].classId;
      this.TeacherClassesId.subjectId = this.TeacherClassesIds[index].subjectId;
      this.TeacherClassesId.subjectName = this.TeacherClassesIds[index].subjectName;
      this.TeacherClassesId.classFullId = this.TeacherClassesIds[index].classFullId;
    }
  }
  GetClasses(teacherId: number) {
    this._Share.changeisloading(true);
    let SendData = { request: teacherId, token: this.Userdata.token } as SendData;
    this._HelperService.GetTeacherClasses(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.TeacherClassesIds = response;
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
    let SendData = { request: this.TeacherClassesId.id, token: this.Userdata.token } as SendData;
    this._ScoreService.IsClassExamExist(SendData).subscribe({
      next: (response) => {
        if (response) {
          console.log(response);
          this.Month=response.month;
          this.MonthName=response.monthName;
          this.Students=response.students;
          this.apierror = '';
          this._Share.changeisloading(false);
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
  SaveScore() {
    if (this.IsForAll) {
      for (let i = 0; i < this.Students.length; i++) {
        if (this.Review !== undefined && this.Review !== null)
          this.Students[i].review = this.Review;
      }
      return;
    }
    if (this.StudentIndex === this.Students.length - 1) {
      alert('هذا اخر طالب');
    }
    if (this.StudentIndex > -1 && this.StudentIndex < this.Students.length) {
      this.Students[this.StudentIndex].review = this.Review;
      this.Review = undefined!;
    }
    if (this.StudentIndex < this.Students.length - 1) {
      this.StudentIndex++;
    }
  }
  SaveStudentScore() {
    let savedata = {
      teacherClassesId: this.TeacherClassesId.id,
      month: this.Month,
      weekId: 0,
      studentScores: this.Students,
      radioType: ''
    };
    this._Share.changeisloading(true);
    let SendData = { request: savedata, token: this.Userdata.token } as SendData;
    this._ScoreService.AddExamScores(SendData).subscribe({
      next: (response) => {
        if (response) {
          if (response.status === 200) {
            this.apierror = '';
            alert('تم إضافة الدرجات بنجاح');
            this._Share.changeisloading(false);
            this._Share.changeHomeSectionName('');
          }
          else
            this.apierror = response.message;
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
  ViewAlert() {
    if (this.VAlert === true)
      this.VAlert = false
    else
      this.VAlert = true
  }
  ViewAlert2() {
    if (this.VAlert2 === true)
      this.VAlert2 = false
    else
      this.VAlert2 = true
  }
  SaveStudentScoreOut() {
    let savedata = {
      teacherClassesId: this.TeacherClassesId.id,
      month: this.Month,
      weekId: 0,
      IsSaved: true,
      studentScores: this.Students,
    };
    this._Share.changeisloading(true);
    this.VAlert2 = false;
    let SendData = { request: savedata, token: this.Userdata.token } as SendData;
    this._ScoreService.AddExamScores(SendData).subscribe({
      next: (response) => {
        if (response) {
          if (response.status === 200) {
            this.apierror = '';
            alert('تم رفع الدرجات بنجاح');
            this._Share.changeisloading(false);
            this._Share.changeHomeSectionName('');
          }
          else
            this.apierror = response.message;
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
}
