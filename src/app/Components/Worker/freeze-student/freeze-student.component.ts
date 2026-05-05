import { Component, OnInit, OnDestroy } from '@angular/core';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { ExamTempleteModelData, IdNumberNameView, StudentMirrorView } from 'src/app/Interface/score';
import { AuthService } from 'src/app/Services/auth.service';
import { ControlService } from 'src/app/Services/control.service';
import { HelperService } from 'src/app/Services/helper.service';
import { ShareService } from 'src/app/Services/share.service';


@Component({
  selector: 'app-freeze-student',
  templateUrl: './freeze-student.component.html',
  styleUrls: ['./freeze-student.component.css']
})
export class FreezeStudentComponent implements OnInit, OnDestroy {

  Students: StudentMirrorView[] = [];
  ExamTemplteData: ExamTempleteModelData[] = [];
  apierror = '';
  private objectUrls: string[] = [];
  SubjectIds: IdNumberNameView[] = [];
  SubjectId = 0;
  ClassesIds: string[] = [];
  ClassesId = '';


  Userdata: User = {} as User;
  private subscription1: Subscription = new Subscription();

  constructor(private _Share: ShareService, private _AuthService: AuthService, private _ControlService: ControlService,
    private Sanitizer: DomSanitizer, private _HelperService: HelperService) { }

  printPage() {
    window.print();
  }

  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
      if (this.Userdata.id === null || this.Userdata.id === undefined) {
        this.GetTeacherData();
      }
    });
  }

  GetTeacherData() {
    this._Share.changeisloading(true);
    let SendData = { request: localStorage.getItem('token')!, token: localStorage.getItem('token')! } as SendData;
    this._AuthService.TeacherDataByToken(SendData).subscribe({
      next: (response) => {
        if (response) {
          localStorage.setItem('token', response.token);
          this._Share.changeUserData(response);
          this._Share.changeisloading(false);
          this.GetSubject();
          this.GetClasses();
        }
      }
    });
  }

  GetSubject() {
    this._Share.changeisloading(true);
    let SendData = {
      request: this.Userdata.schoolId
      , token: this.Userdata.token
    } as SendData;
    this._HelperService.GetSubjectsInSchool(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.SubjectIds = response;
          this._Share.changeisloading(false);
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
    let SendData = { request: this.Userdata.schoolId, token: this.Userdata.token } as SendData;
    this._HelperService.GetClassesNames(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.ClassesIds = response;
          this._Share.changeisloading(false);
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }

  ngOnDestroy(): void {
    this.objectUrls.forEach((url) => URL.revokeObjectURL(url));
  }

  private createQrCodeUrl(qrData: number[] | string): SafeUrl | string {
    if (!qrData) {
      return '';
    }

    if (Array.isArray(qrData)) {
      const url = URL.createObjectURL(new Blob([new Uint8Array(qrData)], { type: 'image/png' }));
      this.objectUrls.push(url);
      return this.Sanitizer.bypassSecurityTrustUrl(url);
    }

    return qrData.startsWith('data:') ? qrData : `data:image/png;base64,${qrData}`;
  }
  
  GetTitleShare() {
    this.apierror = '';
    this.Students = [];
    this._Share.changeisloading(true);
    let SendData = {
      request: {
        schoolId: this.Userdata.schoolId,
        subjectId: this.SubjectId,
        className: this.ClassesId
      }, token: 'this.Userdata.token'
    } as SendData;
    this._ControlService.MerrorData(SendData).subscribe({
      next: (response) => {
        if (response) {
          console.log(response);
          response.forEach(element => {
            this.Students.push({
              className: element.className,
              examTemplte: element.examTemplte,
              margeType: element.margeType,
              placeNumber: element.placeNumber,
              schoolName: element.schoolName,
              studentId: element.studentId,
              studentName: element.studentName,
              subjectName: element.subjectName,
              hallNumber:element.hallNumber,
              qrCode: this.createQrCodeUrl(element.qrCode)
            } as StudentMirrorView)
          });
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