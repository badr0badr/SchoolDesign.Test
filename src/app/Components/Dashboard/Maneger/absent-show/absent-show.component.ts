import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { User, Users } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { AbsentDataView, AllAbsentView, MainAllAbsentView } from 'src/app/Interface/score';
import { AbsentService } from 'src/app/Services/absent.service';
import { HelperService } from 'src/app/Services/helper.service';
import { ScoreService } from 'src/app/Services/score.service';
import { ShareService } from 'src/app/Services/share.service';
import { TeacherService } from 'src/app/Services/teacher.service';

@Component({
  selector: 'app-absent-show',
  templateUrl: './absent-show.component.html',
  styleUrls: ['./absent-show.component.css']
})
export class AbsentShowComponent {
  constructor(private _Share: ShareService, private _TeacherService: TeacherService
    , private _HelperService: HelperService, private _AbsentService: AbsentService) { }
  private subscription1 = new Subscription();
  Userdata = {} as User;
  apierror = '';
  Absent: MainAllAbsentView = undefined!;
  AbsentData: AbsentDataView[] = [];
  ClassId = 0;
  ClassFullId = '';
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetAllAbsentView();
  }
  GetAllAbsentView() {
    this._Share.changeisloading(true);
    let SendData = { request: this.Userdata.schoolId, token: this.Userdata.token };
    this._AbsentService.GetAllAbsentView(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.Absent = response;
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
  ShowAbsentData(id: number, classid: number, classfullid: string) {
    if (id == 0) {
      this.apierror = 'لم يتم تسجيل بيانات الغياب لهذا الصف';
      return;
    }
    this.ClassId = classid;
    this.ClassFullId = classfullid;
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
    this.IsStartEdit = false;
  }
  DeleteClassId = 0;
  DAlert = false;
  ViewDAlert(cid: number) {
    this.DeleteClassId = cid;
    this.DAlert = !this.DAlert;
  }
  DeleteAbsentData() {
    this._Share.changeisloading(true);
    this.VSAlert = false;
    let SendData = { request: this.DeleteClassId, token: this.Userdata.token } as SendData;
    this._AbsentService.DeleteAbsent(SendData).subscribe({
      next: (response) => {
        if (response) {
          if (response.status === 200) {
            this._Share.changeisloading(false);
            this.GetAllAbsentView();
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
  //                  Edit
  VSAlert: boolean = false;
  IsStartEdit: boolean = false;
  ChangeAbsentData(index: number) {
    this.AbsentData[index].isExist = !this.AbsentData[index].isExist;
    this.IsStartEdit = true;
  }
  SaveResetAbsentData() {
    this._Share.changeisloading(true);
    this.VSAlert = false;
    let SendData: SendData = undefined!;
    SendData = { request: this.AbsentData, token: this.Userdata.token } as SendData;
    this._AbsentService.SaveResetAbsentData(SendData).subscribe({
      next: (response) => {
        if (response) {
          if (response.status === 200) {
            this.apierror = '';
            this.AbsentData = [];
            this.IsStartEdit = false;
            this.IsAddAbsent = false;
            this.VSAlert = false;
            this.GetAllAbsentView();
          }
          else {
            this.apierror = response.message;
            this.VSAlert = false;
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
  ViewSaveAlert() {
    this.VSAlert = !this.VSAlert;
  }
  //                   Add
  IsAddAbsent: boolean = false;
  Teachers: Users[] = [];
  TeacherId: number = 0;
  StudentsAbsent: { id: number, name: string, isExist: boolean }[] = [];
  VAlert: boolean = false;
  AddAbsentData(classid: number, classfullid: string) {
    this.GetStudents(classid);
    this._Share.changeisloading(true);
    this.ClassId = classid;
    this.ClassFullId = classfullid;
    this.IsStartEdit = true;
    this.Absent = undefined!;
    this.AbsentData = [];
    this.IsAddAbsent = true;
    this._Share.changeisloading(false);
  }
  GetStudents(cid: number) {
    this.StudentsAbsent = [];
    this._Share.changeisloading(true);
    let SendData: SendData = undefined!;
    SendData = { request: cid, token: this.Userdata.token } as SendData;
    this._HelperService.GetStudent(SendData).subscribe({
      next: (response) => {
        if (response) {
          response.forEach(element => {
            this.StudentsAbsent.push({
              id: element.id,
              name: element.name,
              isExist: true
            });
          });
          this._Share.changeisloading(false);
          this.apierror = '';
          this.GetTeachers();
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
  GetTeachers() {
    this.Teachers = [];
    this._Share.changeisloading(true);
    let SendData = { request: this.Userdata.id, token: this.Userdata.token } as SendData;
    this._TeacherService.GetTeachers(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.Teachers = response;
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
    this.VAlert = !this.VAlert;
  }
  SaveStudentAbsent() {
    if (this.TeacherId === 0) {
      this.apierror = 'يرجى اختيار المعلم المسؤول عن الغياب';
      this.VAlert = false;
      return;
    }
    this._Share.changeisloading(true);
    let SendData: SendData = undefined!;
    this.VAlert = false;
    let savedata = {
      classId: this.ClassId,
      teacherId: this.TeacherId,
      students: this.StudentsAbsent,
      classNumber: 1,
      isTwoPart: false
    };
    SendData = { request: savedata, token: this.Userdata.token } as SendData;
    this._AbsentService.SaveAbsentStudents(SendData).subscribe({
      next: (response) => {
        if (response) {
          if (response.status === 200) {
            this.apierror = '';
            this.VAlert = false;
            this.IsStartEdit = false;
            this.IsAddAbsent = false;
            this.StudentsAbsent = [];
            this.GetAllAbsentView();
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
}