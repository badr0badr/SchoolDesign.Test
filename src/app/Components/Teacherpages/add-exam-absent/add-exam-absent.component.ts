import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { ExamAbsentDataClass, IdNumberNameView, StudentAbsentData } from 'src/app/Interface/score';
import { TeacherClassesView } from 'src/app/Interface/teacher';
import { AbsentService } from 'src/app/Services/absent.service';
import { HelperService } from 'src/app/Services/helper.service';
import { ShareService } from 'src/app/Services/share.service';
import { TeacherService } from 'src/app/Services/teacher.service';

@Component({
  selector: 'app-add-exam-absent',
  templateUrl: './add-exam-absent.component.html',
  styleUrls: ['./add-exam-absent.component.css']
})
export class AddExamAbsentComponent {
  constructor(private _Share: ShareService, private _HelperService: HelperService, private _AbsentService: AbsentService) { }
  private subscription1: Subscription = new Subscription();
  Userdata: User = {} as User;
  apierror: string = '';
  MonthName: string = '';
  Month: number = 0;
  ClassName: string = '';
  ClassNames: string[] = [];
  ClassId: number = 0;
  ClassIds: ExamAbsentDataClass[] = [];
  SubjectId: number = 0;
  SubjectIds: IdNumberNameView[] = [];
  TeacherId: number = 0;
  TeacherIds: IdNumberNameView[] = [];
  StudentsAbsent: StudentAbsentData[] = [];
  VAlert: boolean = false;
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetClasses();
  }
  GetClasses() {
    this._Share.changeisloading(true);
    let SendData = { request: this.Userdata.schoolId, token: this.Userdata.token } as SendData;
    this._HelperService.GetClassesNames(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.ClassNames = response;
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
  GetData() {
    this._Share.changeisloading(true);
    let SendData = {
      request: {
        schoolId: this.Userdata.schoolId,
        className: this.ClassName
      }, token: this.Userdata.token
    } as SendData;
    this._AbsentService.GetExamAbsentData(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.MonthName = response.monthName;
          this.Month = response.month;
          this.TeacherIds = response.teachers;
          this.ClassIds = response.classes;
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
  ChangeClass() {
    this.SubjectIds = this.ClassIds.find(c => c.id === this.ClassId)?.subjects ?? [];
    for (let i = 0; i < this.ClassIds.length; i++) {
      if (this.ClassIds[i].id == this.ClassId) {
        this.SubjectIds = this.ClassIds[i].subjects;
      }
    }
  }
  GetAbsentClassExist() {
    this._Share.changeisloading(true);
    let SendData = { request: this.ClassId, token: this.Userdata.token } as SendData;
    this._AbsentService.GetStudentExamAbsent(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.StudentsAbsent = response;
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
  ChangeAbsent(index: number) {
    this.StudentsAbsent[index].isExist = !this.StudentsAbsent[index].isExist;
  }
  ViewAlert() {
    if (this.VAlert === true)
      this.VAlert = false
    else
      this.VAlert = true
  }
  SaveStudentAbsent() {
    this._Share.changeisloading(true);
    let SendData: SendData = undefined!;
    this.VAlert = false;
    SendData = {
      request: {
        classId: this.ClassId,
        teacherId: this.Userdata.id,
        students: this.StudentsAbsent,
        subjectId: this.SubjectId,
        month: this.Month
      }, token: this.Userdata.token
    } as SendData;
    this._AbsentService.SaveAbsentStudentsExam(SendData).subscribe({
      next: (response) => {
        if (response) {
          if (response.status === 200) {
            alert('تم حفظ الغياب')
            this.apierror = '';
            this.VAlert = false;
            this.Month = 0;
            this.MonthName = '';
            this.ClassId = 0;
            this.SubjectId = 0;
            this.TeacherId = 0;
            this.StudentsAbsent = [];
            this.ClassIds = [];
            this.SubjectIds = [];
            this.TeacherIds = [];
            this.GetData();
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
}
