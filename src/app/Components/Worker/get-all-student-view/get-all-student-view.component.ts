import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { ClassStudentsView, GetAllStudentStaticsSchoolData } from 'src/app/Interface/score';
import { HelperService } from 'src/app/Services/helper.service';
import { ShareService } from 'src/app/Services/share.service';
import { StudentService } from 'src/app/Services/student.service';

@Component({
  selector: 'app-get-all-student-view',
  templateUrl: './get-all-student-view.component.html',
  styleUrls: ['./get-all-student-view.component.css']
})
export class GetAllStudentViewComponent {
  SchoolData: GetAllStudentStaticsSchoolData = undefined!;
  apierror: string = '';
  FileName: string = '';
  Students: ClassStudentsView[] = [];
  constructor(private _StudentService: StudentService, private _Share: ShareService, private _HelperService: HelperService) { }
  private subscription1: Subscription = new Subscription();
  Userdata: User = {} as User;
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetSchoolData();
  }
  GetSchoolData() {
    this.apierror = '';
    this._Share.changeisloading(true);
    let senddata: SendData = { request: this.Userdata.schoolId, token: this.Userdata.token };
    this._StudentService.GetAllStudentStatics(senddata).subscribe({
      next: (response) => {
        if (response) {
          this.SchoolData = response;
          this.FileName=response.reportName;
          this._Share.changeisloading(false);
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
  Getstudents(ClassId: number) {
    this._Share.changeisloading(true);
    let senddata: SendData = { request: ClassId, token: this.Userdata.token };
    this._StudentService.GetClassStudents(senddata).subscribe({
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
  Download(): void {
    this._HelperService.DownloadFile(this.FileName).subscribe({
      next: (response: Blob) => {
        if (response) {
          const Url = window.URL.createObjectURL(response);
          const a = document.createElement('a');
          a.href = Url;
          this._Share.changeisloading(false);
          a.download = this.FileName;
          document.body.appendChild(a);
          a.click();
          window.URL.revokeObjectURL(Url);
          a.remove();
          this.apierror = '';
        }
      },
      error: (err) => {
        this.apierror = 'Download Failed' + err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
}
