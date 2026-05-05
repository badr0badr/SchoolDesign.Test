import { Component, ElementRef, Inject, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { IdNumberNameView, StudentScoreData } from 'src/app/Interface/score';
import { TeacherClassesView } from 'src/app/Interface/teacher';
import { HelperService } from 'src/app/Services/helper.service';
import { ReportsService } from 'src/app/Services/reports.service';
import { ScoreService } from 'src/app/Services/score.service';
import { ShareService } from 'src/app/Services/share.service';

@Component({
  selector: 'app-addscore',
  templateUrl: './addscore.component.html',
  styleUrls: ['./addscore.component.css']
})
export class AddscoreComponent {
  constructor(private _Share: ShareService, private _HelperService: HelperService,
     private _ScoreService: ScoreService,private _ReportService:ReportsService) { }
  TeacherClassesIds: TeacherClassesView[] = [];
  TeacherClassesId: TeacherClassesView = { id: 0, classFullId: '', classId: 0, subjectId: 0, subjectName: '', level: 0 }
  TCID: number = 0;
  VAlert: boolean = false;
  showAverages: boolean = false;
  VAlert2: boolean = false;
  IsForAll: boolean = false;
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
  WeekId: number = 0;
  StudentIndex: number = 0;
  WeekName: string = '';
  WeekIds: IdNumberNameView[] = [];
  apierror: string = '';
  Review: number = 0;
  Behavior: number = 0;
  Homework: number = 0;
  Activity: number = 0;
  Missions: number = 0;
  Oral: number = 0;
  Classwork: number = 0;
  Absent: number = 0;
  IsValid: boolean = false;
  studentId: number = 0;
  Students: StudentScoreData[] = [];
  Average: StudentScoreData = undefined!;
  Userdata: User = {} as User;
  private subscription1: Subscription = new Subscription();
  @ViewChild('targetElement') target!: ElementRef;
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetClasses(this.Userdata.id);
  }
  IsAll() {
    if (this.IsForAll) {
      this.Review = undefined!;
      this.Homework = undefined!;
      this.Behavior = undefined!;
      this.Activity = undefined!;
      this.Oral = undefined!;
      this.Missions = undefined!;
      this.Classwork = undefined!;
      this.ChangeIsValid();
    }
    else {
      this.Review = 0;
      this.Homework = 0;
      this.Behavior = 0;
      this.Activity = 0;
      this.Oral = 0;
      this.Missions = 0;
      this.Classwork = 0;
      this.changestudentIndex(this.Students[this.StudentIndex].id);
      this.ChangeIsValid();
    }
  }
  changestudentIndex(studentid: number = 0) {
    if (studentid == 0)
      this.StudentIndex = this.Students.findIndex(p => p.id == this.studentId);
    else
      this.StudentIndex = this.Students.findIndex(p => p.id == studentid);
    // Guard against invalid student index
    if (this.StudentIndex < 0 || this.StudentIndex >= this.Students.length) {
      return;
    }
    this.Review = this.Students[this.StudentIndex].review;
    this.Homework = this.Students[this.StudentIndex].homework;
    this.Behavior = this.Students[this.StudentIndex].behavior;
    this.Activity = this.Students[this.StudentIndex].activity;
    this.Oral = this.Students[this.StudentIndex].oral;
    this.Missions = this.Students[this.StudentIndex].missions;
    this.Classwork = this.Students[this.StudentIndex].classwork;
    this.Absent = this.Students[this.StudentIndex].absent;
    if (this.target) {
      this.target.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'nearest' });
    }
  }
  ChangeIsValid() {
    if (this.TeacherClassesId.level === 1) {
      if (this.Classwork < 0 || this.Classwork > 20) {
        this.IsValid = false;
        return;
      }
      if (this.Homework < 0 || this.Homework > 20) {
        this.IsValid = false;
        return;
      }
      if (this.Review < 0 || this.Review > 20) {
        this.IsValid = false;
        return;
      }
      if (this.Oral < 0 || this.Oral > 10) {
        this.IsValid = false;
        return;
      }
      if (this.Activity < 0 || this.Activity > 20) {
        this.IsValid = false;
        return;
      }
      if (this.Missions < 0 || this.Missions > 5) {
        this.IsValid = false;
        return;
      }
      if (this.Behavior < 0 || this.Behavior > 5) {
        this.IsValid = false;
        return;
      }
    }
    if (this.TeacherClassesId.level === 2) {
      if (this.Review < 0 || this.Review > 5) {
        this.IsValid = false;
        return;
      }
      if (this.Homework < 0 || this.Homework > 5) {
        this.IsValid = false;
        return;
      }
      if (this.Behavior < 0 || this.Behavior > 5) {
        this.IsValid = false;
        return;
      }
      if (this.Missions < 0 || this.Missions > 10) {
        this.IsValid = false;
        return;
      }
      if (this.Activity < 0 || this.Activity > 5) {
        this.IsValid = false;
        return;
      }
    }
    if (this.TeacherClassesId.level === 3) {
      if (this.Review < 0 || this.Review > 20) {
        this.IsValid = false;
        return;
      }
      if (this.Homework < 0 || this.Homework > 10) {
        this.IsValid = false;
        return;
      }
      if (this.Behavior < 0 || this.Behavior > 10) {
        this.IsValid = false;
        return;
      }
    }
    if (this.TeacherClassesId.level === 4) {
      if (this.Review < 0 || this.Review > 20) {
        this.IsValid = false;
        return;
      }
      if (this.Homework < 0 || this.Homework > 10) {
        this.IsValid = false;
        return;
      }
    }
    if (this.TeacherClassesId.level === 0)
      this.IsValid = false;
    else
      this.IsValid = true;
  }
  changeTC() {
    let index = this.TeacherClassesIds.findIndex(p => p.id == this.TCID);
    if (index > -1) {
      this.TeacherClassesId = this.TeacherClassesIds[index];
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
      teacherClassesId: this.TeacherClassesId.id
    };
    let SendData = { request: savedata, token: this.Userdata.token } as SendData;
    this._ScoreService.IsClassExist(SendData).subscribe({
      next: (response) => {
        if (response) {
          if (response.status === 200) {
            this.apierror = '';
            this.GetStudents();
            this.showAverages = false;
          }
          else if(response.status===401){
            this.apierror = response.message;
            this.GetAverage();
          }
          else {
            this.apierror = response.message;
            this._Share.changeisloading(false);
          }
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
  GetStudents() {
    this.WeekName = this.WeekIds.find(p => p.id == this.WeekId)?.name || '';
    this.Students = [];
    this._Share.changeisloading(true);
    let SendData = {
      request: {
        classId: this.TeacherClassesId.classId,
        weekId: this.WeekId,
        subjectId: this.TeacherClassesId.subjectId
      }, token: this.Userdata.token
    } as SendData;
    this._ScoreService.GetStudentForClassScore(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.Students = response;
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
  SaveScore() {
    if (this.IsForAll) {
      for (let i = 0; i < this.Students.length; i++) {
        if (this.Review !== undefined && this.Review !== null)
          this.Students[i].review = this.Review;
        if (this.Behavior !== undefined && this.Behavior !== null)
          this.Students[i].behavior = this.Behavior;
        if (this.Homework !== undefined && this.Homework !== null)
          this.Students[i].homework = this.Homework;
        if (this.Activity !== undefined && this.Activity !== null)
          this.Students[i].activity = this.Activity;
        if (this.Oral !== undefined && this.Oral !== null)
          this.Students[i].oral = this.Oral;
        if (this.Classwork !== undefined && this.Classwork !== null)
          this.Students[i].classwork = this.Classwork;
        if (this.Missions !== undefined && this.Missions !== null)
          this.Students[i].missions = this.Missions;
      }
      return;
    }
    if (this.StudentIndex === this.Students.length - 1) {
      alert('هذا اخر طالب');
    }
    if (this.StudentIndex > -1 && this.StudentIndex < this.Students.length) {
      this.Students[this.StudentIndex].review = this.Review;
      this.Students[this.StudentIndex].behavior = this.Behavior;
      this.Students[this.StudentIndex].homework = this.Homework;
      this.Students[this.StudentIndex].activity = this.Activity;
      this.Students[this.StudentIndex].oral = this.Oral;
      this.Students[this.StudentIndex].classwork = this.Classwork;
      this.Students[this.StudentIndex].missions = this.Missions;
      this.changestudentIndex(this.Students[this.StudentIndex].id);
      this.ChangeIsValid();
    }
    if (this.StudentIndex < this.Students.length - 1) {
      this.StudentIndex++;
      this.changestudentIndex(this.Students[this.StudentIndex].id);
    }
    this.studentId = undefined!;
  }
  SaveStudentScore() {
    let savedata = {
      teacherClassesId: this.TeacherClassesId.id,
      month: this.Month,
      weekId: this.WeekId,
      studentScores: this.Students,
    };
    this._Share.changeisloading(true);
    this.VAlert = false;
    this.showAverages = true;
    let SendData = { request: savedata, token: this.Userdata.token } as SendData;
    this._ScoreService.AddScores(SendData).subscribe({
      next: (response) => {
        if (response) {
          if (response.status === 200) {
            this.apierror = '';
            alert('تم إضافة الدرجات بنجاح');
            this._Share.changeisloading(false);
            this.GetAverage();
            this.Students = [];
            this.showAverages = true;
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
      weekId: this.WeekId,
      IsSaved: true,
      studentScores: this.Students,
    };
    this._Share.changeisloading(true);
    this.VAlert2 = false;
    let SendData = { request: savedata, token: this.Userdata.token } as SendData;
    this._ScoreService.AddScores(SendData).subscribe({
      next: (response) => {
        if (response) {
          if (response.status === 200) {
            this.apierror = '';
            alert('تم رفع الدرجات بنجاح');
            this._Share.changeisloading(false);
            this.GetAverage();
            this.Students = [];
            this.showAverages = true;
          }
          else
            this.apierror = response.message;
          this._Share.changeisloading(false);
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
  GetAverage() {
    this._Share.changeisloading(true);
    let SendData = {
      request: {
        classId: this.TeacherClassesId.classId,
        weekId: this.WeekId,
        subjectId: this.TeacherClassesId.subjectId
      }, token: this.Userdata.token
    } as SendData;
    this._ReportService.GetAverageForClass(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.Average = response;
          this.showAverages=true;
          this._Share.changeisloading(false);
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
}