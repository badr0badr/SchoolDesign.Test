import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { IdNumberNameView, StudentAbsentData } from 'src/app/Interface/score';
import { TeacherClassesView } from 'src/app/Interface/teacher';
import { AbsentService } from 'src/app/Services/absent.service';
import { HelperService } from 'src/app/Services/helper.service';
import { ShareService } from 'src/app/Services/share.service';
import { TeacherService } from 'src/app/Services/teacher.service';

@Component({
  selector: 'app-absentstudents',
  templateUrl: './absentstudents.component.html',
  styleUrls: ['./absentstudents.component.css']
})
export class AbsentstudentsComponent {
  constructor(private _Share: ShareService, private _TeacherService: TeacherService,
    private _HelperService: HelperService , private _AbsentService: AbsentService) { }
  private subscription1: Subscription = new Subscription();
  Userdata: User = {} as User;
  TeacherClassesIds: TeacherClassesView[] = [];
  TeacherClassesId: TeacherClassesView = { id: 0, classFullId: '', classId: 0, subjectId: 0, subjectName: '',level:0 }
  apierror: string = '';
  ClassId: string = '';
  ClassNumber: number = 1;
  IsTwoPart: boolean = false;
  Ischosen: boolean = false;
  ClassIds: IdNumberNameView[] = [];
  TCID: number = 0;
  IsStep: boolean = false;
  StudentsAbsent: StudentAbsentData[] = [];
  VAlert: boolean = false;
  selectedType:string|null=null;
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetClasses();
    this.GetAllClasses();
  }
  GetAllClasses() {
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
  GetClasses() {
    this._Share.changeisloading(true);
    let SendData = { request: this.Userdata.id, token: this.Userdata.token } as SendData;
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
  IsAbsentClassExist() {
    this._Share.changeisloading(true);
    let SendData: SendData = undefined!;
    if (this.IsStep === false) {
      let savedata = {
        teacherClassesId: this.TeacherClassesId.id,
        classNumber:this.ClassNumber,
        isTwoPart: this.IsTwoPart
      };
      SendData = { request: savedata, token: this.Userdata.token } as SendData;
    }
    else {
      let savedata = {
        classId: this.ClassId,
        teacherId: this.Userdata.id,
        classNumber:this.ClassNumber,
        isTwoPart: this.IsTwoPart
      };
      SendData = { request: savedata, token: this.Userdata.token } as SendData;
    }
    this._AbsentService.IsAbsentClassExist(SendData).subscribe({
      next: (response) => {
        if (response) {
          if (response.status === 200) {
            this.apierror = '';
            this.GetStudents();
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
  GetStudents() {
    this.StudentsAbsent = [];
    this._Share.changeisloading(true);
    let SendData: SendData = undefined!;
    if (this.IsStep === false) {
      SendData = { request: this.TeacherClassesId.classId, token: this.Userdata.token } as SendData;
    }
    else {
      SendData = { request: this.ClassId, token: this.Userdata.token } as SendData;
    }
    this._AbsentService.GetStudentAbsent(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.StudentsAbsent=response;
          this._Share.changeisloading(false);
          this.apierror = '';
          if(this.ClassNumber!=1)
            this.ViewAlert();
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
    if (this.IsStep === false) {
      let savedata = {
        teacherClassesId: this.TeacherClassesId.id,
        students: this.StudentsAbsent,
        classNumber: this.ClassNumber,
        isTwoPart: this.IsTwoPart
      };
      SendData = { request: savedata, token: this.Userdata.token } as SendData;
    }
    else {
      let savedata = {
        classId: this.ClassId,
        teacherId: this.Userdata.id,
        students: this.StudentsAbsent,
        classNumber: this.ClassNumber,
        isTwoPart: this.IsTwoPart
      };
      SendData = { request: savedata, token: this.Userdata.token } as SendData;
    }
    this._AbsentService.SaveAbsentStudents(SendData).subscribe({
      next: (response) => {
        if (response) {
          if (response.status === 200) {
            alert('تم حفظ الغياب')
            this.apierror = '';
            this.VAlert = false;
            this._Share.changeHomeSectionName('');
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
  ChangeIsTwoPart(ispart:boolean){
    this.IsTwoPart=ispart;
    this.Ischosen=true;    
  }
  ChangeIsStep(){
    this.IsStep=!this.IsStep;
    this.Ischosen=this.IsStep;
    this.selectedType = null;
  }
}
