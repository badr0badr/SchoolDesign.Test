import { GetAllAbsentDataView } from './../../../Interface/score';
import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { User, Users } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { IdNumberNameView, TeacherTitleView } from 'src/app/Interface/score';
import { Role } from 'src/app/Interface/teacher';
import { HelperService } from 'src/app/Services/helper.service';
import { ShareService } from 'src/app/Services/share.service';
import { TeacherService } from 'src/app/Services/teacher.service';
import { SupervisorComponent } from '../../supervisor/supervisor.component';
import { SupervisorService } from 'src/app/Services/supervisor.service';

@Component({
  selector: 'app-addteacher',
  templateUrl: './addteacher.component.html',
  styleUrls: ['./addteacher.component.css']
})
export class AddteacherComponent {
  apierror: string = '';
  subjects: IdNumberNameView[] = [];
  Roles: IdNumberNameView[] = [];
  Titles: TeacherTitleView[] = [];
  Teachers: Users[] = [];
  IsActive: boolean = false;
  addteacherform: FormGroup = new FormGroup({
    name: new FormControl(null, [Validators.maxLength(400), Validators.minLength(3), Validators.required]),
    roleId: new FormControl(null, [Validators.required]),
    subjectId: new FormControl(null, [Validators.required]),
    Grade: new FormControl(null, [Validators.required]),
    TitleId: new FormControl(null, [Validators.required])
  });
  constructor(private _TeacherService: TeacherService, private _Share: ShareService, private _SupervisorService: SupervisorService, private _HelperService: HelperService) { }
  Userdata: User = {} as User;
  private subscription1: Subscription = new Subscription();
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetRoles();
    this.GetSubjects();
    this.GetTeachers();
    this.GetTitels();
  }
  GetTitels() {
    this._Share.changeisloading(true);
    this._SupervisorService.GetAllTeacherTitles().subscribe({
      next: (response) => {
        this.Titles = response;
        this._Share.changeisloading(false);
      },
      error: (err: any) => {
        this.apierror = err.error.message;
        if (err.error.errors) {
          this.apierror += '\n' + Object.values(err.error.errors).flat().join(', ');
        }
        this._Share.changeisloading(false);
      }
    })
  }
  GetRoles() {
    this._Share.changeisloading(true);
    this._HelperService.GetRoles().subscribe({
      next: (response) => {
        this.Roles = response;
        this._Share.changeisloading(false);
      },
      error: (err: any) => {
        this.apierror = err.error.message;
        if (err.error.errors) {
          this.apierror += '\n' + Object.values(err.error.errors).flat().join(', ');
        }
        this._Share.changeisloading(false);
      }
    })
  }
  GetSubjects() {
    this._Share.changeisloading(true);
    let SendData = { request: 0, token: this.Userdata.token } as SendData;
    this._HelperService.GetSubjects(SendData).subscribe({
      next: (response) => {
        this.subjects = response;
        this._Share.changeisloading(false);
      },
      error: (err: any) => {
        this.apierror = err.error.message;
        if (err.error.errors) {
          this.apierror += '\n' + Object.values(err.error.errors).flat().join(', ');
        }
        this._Share.changeisloading(false);
      }
    })
  }
  addteacher(dataform: FormGroup) {
    this.apierror = '';
    let addteacherformdata = {
      schoolId: this.Userdata.schoolId,
      name: dataform.value.name,
      roleId: dataform.value.roleId,
      mainSubjectId: dataform.value.subjectId,
      grade: dataform.value.Grade,
      teacherTitleId: dataform.value.TitleId,
    };

    this._Share.changeisloading(true);
    if (this.IsActive) {
      let senddata: SendData = { request: addteacherformdata, token: this.Userdata.token };
      this._TeacherService.AddTeacher(senddata).subscribe({
        next: (response) => {
          if (response.status === 200) {
            alert('تم إضافة المعلم بنجاح');
            dataform.value.name = '';
            dataform.value.roleId = null;
            dataform.value.subjectId = null;
            dataform.value.Grade = null;
            dataform.value.TitleId = null;
            this.GetTeachers();
            this._Share.changeisloading(false);
          } else {
            this.apierror = response.message;
            this._Share.changeisloading(false);
          }
        },
        error: (err: any) => {
          this._Share.changeisloading(false);
          this.apierror = err.error.message;
          if (err.error.errors) {
            this.apierror += '\n' + Object.values(err.error.errors).flat().join(', ');
          }
        }
      })
    }
  }
  cheakActivation() {
    this.apierror = '';
    if (this.addteacherform.value.roleId == 'Teacher') {
      if (this.addteacherform.value.subjectId != null && this.addteacherform.value.Grade != null && this.addteacherform.value.TitleId != null) {
        this.ChangeSubject();
        this._Share.changeisloading(false);
        return;
      } else {
        this.IsActive = false;
      }
    } else if (this.addteacherform.value.roleId == 'TeacherSuper') {
      if (this.addteacherform.value.subjectId != null && this.addteacherform.value.Grade != null && this.addteacherform.value.TitleId != null) {
        this.IsActive = true;
      } else {
        this.IsActive = false;
      }
    } else {
      this.IsActive = true;
    }
    this._Share.changeisloading(false);
  }
  ChangeSubject() {
    this.apierror = '';
    this._Share.changeisloading(true);
    this.IsActive = false;
    let senddata: SendData = {
      request: {
        schoolId: this.Userdata.schoolId,
        subjectId: this.addteacherform.value.subjectId,
        stage: this.addteacherform.value.Grade,
      }, token: this.Userdata.token
    };
    this._TeacherService.CheckManagement(senddata).subscribe({
      next: (response) => {
        if (response.status === 200) {
          this.IsActive = true;
        } else {
          this.apierror = response.message;
          this.IsActive = false;
        }
        this._Share.changeisloading(false);
      },
      error: (err: any) => {
        this.apierror = err.error.message;
        if (err.error.errors) {
          this.apierror += '\n' + Object.values(err.error.errors).flat().join(', ');
        }
        this._Share.changeisloading(false);
      }
    })
  }
  GetTeachers() {
    this._Share.changeisloading(true);
    let senddata: SendData = { request: this.Userdata.schoolId, token: this.Userdata.token };
    this._TeacherService.GetAllWorkers(senddata).subscribe({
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
  VAlert: boolean = false;
  DeleteTeacherId: number = 0;
  ViewAlert(Teacher: number) {
    this.DeleteTeacherId = Teacher;
    if (this.VAlert === true)
      this.VAlert = false
    else
      this.VAlert = true
  }
  ConfirmDelete() {
    this._Share.changeisloading(true);
    let senddata: SendData = { request: this.DeleteTeacherId, token: this.Userdata.token };
    this._TeacherService.DeleteTeacher(senddata).subscribe({
      next: (response) => {
        if (response.status === 200) {
          this.GetTeachers();
          this._Share.changeisloading(false);
        } else {
          this.apierror = response.message;
          this._Share.changeisloading(false);
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
    this.VAlert = false;
  }



  EditTeacher(dataform: FormGroup) {
    this.apierror = '';
    this._Share.changeisloading(true);
    if (this.IsActive) {
      let editTeacherFormData = {
        id: dataform.value.id,
        name: dataform.value.name,
        password: dataform.value.password || '', 
        roleId: dataform.value.roleId,
        mainSubjectId: dataform.value.subjectId,
        grade: dataform.value.Grade,
        teacherTitleId: dataform.value.TitleId,
        titleDate: dataform.value.titleDate || null 
      };
      let senddata: SendData = {
        request: editTeacherFormData,
        token: this.Userdata.token
      };
      this._TeacherService.EditTeacher(senddata).subscribe({
        next: (response) => {
          if (response.status === 200) {
            alert('تم تعديل بنجاح');
            dataform.reset();
            this.GetTeachers();
            this._Share.changeisloading(false);
          } else {
            this.apierror = response.message;
            this._Share.changeisloading(false);
          }
        },
        error: (err: any) => {
          this._Share.changeisloading(false);
          this.apierror = err.error.message;
          if (err.error.errors) {
            this.apierror += '\n' + Object.values(err.error.errors).flat().join(', ');
          }
        }
      })
    }
  }


}