import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { IdNumberNameView } from 'src/app/Interface/score';
import { ClassShareForSubject, TitleShareView } from 'src/app/Interface/teacher';
import { HelperService } from 'src/app/Services/helper.service';
import { ShareService } from 'src/app/Services/share.service';
import { SupervisorService } from 'src/app/Services/supervisor.service';

@Component({
  selector: 'app-budget',
  templateUrl: './budget.component.html',
  styleUrls: ['./budget.component.css']
})
export class BudgetComponent {
SubjectIds: IdNumberNameView[] = [];
  SubjectId: number = 0;
  apierror: string = '';
  Details: ClassShareForSubject = undefined!;
  Titles:TitleShareView[]=[];
  FileName1: string = '';
  FileName2: string = '';
  constructor(private _Share: ShareService, private _SupervisorService: SupervisorService,
    private _HelperService: HelperService) { }
  Userdata: User = {} as User;
  private subscription1: Subscription = new Subscription();
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetSubject();
  }

  GetSubject() {
    this._Share.changeisloading(true);
    let SendData = { request: this.Userdata.id, token: this.Userdata.token } as SendData;
    this._HelperService.GetSubjectsSupervisior(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.SubjectIds = response;
          this.SubjectId = this.SubjectIds[0]?.id || 0;
          this.GetClassShare();
          this.GetTitleShare();
          this._Share.changeisloading(false);
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }

  GetClassShare() {
    this._Share.changeisloading(true);
    let SendData = { request: {
      schoolId: this.Userdata.schoolId,
      subjectId: this.SubjectId
    }, token: this.Userdata.token } as SendData;
    this._SupervisorService.ClassShareForSubject(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.Details = response;
          this.FileName2=response.reportName;
          this._Share.changeisloading(false);
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
    GetTitleShare() {
    this._Share.changeisloading(true);
    let SendData = { request: {
      schoolId: this.Userdata.schoolId,
      subjectId: this.SubjectId,
      teacherId: this.Userdata.id
    }, token: this.Userdata.token } as SendData;
    this._SupervisorService.TitlesShare(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.Titles = response.data;
          this.FileName1=response.reportName;
          this.GetClassShare();
          this._Share.changeisloading(false);
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }

getMultiply(num1: any, num2: any) {
   return Number(num1) * Number(num2);
}

getTotal(columnName: string): number {
  return this.Titles.reduce((sum, item: any) => sum + (Number(item[columnName]) || 0), 0);
}

getTotalClassNumber(): number {
  if (!this.Details || !this.Details.tShare) return 0;
  return this.Details.tShare.reduce((acc, curr) => acc + (Number(curr.classNumber) || 0), 0);
}

getTotalShare(): number {
  if (!this.Details || !this.Details.tShare) return 0;
  return this.Details.tShare.reduce((acc, curr) => {
    const rowTotal = (Number(curr.classNumber) || 0) * (Number(curr.legalShare) || 0);
    return acc + rowTotal;
  }, 0);
}


  Download1(): void {
    this._HelperService.DownloadFile(this.FileName1).subscribe({
      next: (response: Blob) => {
        if (response) {
          const Url = window.URL.createObjectURL(response);
          const a = document.createElement('a');
          a.href = Url;
          this._Share.changeisloading(false);
          a.download = this.FileName1;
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
  Download2(): void {
    this._HelperService.DownloadFile(this.FileName2).subscribe({
      next: (response: Blob) => {
        if (response) {
          const Url = window.URL.createObjectURL(response);
          const a = document.createElement('a');
          a.href = Url;
          this._Share.changeisloading(false);
          a.download = this.FileName2;
          document.body.appendChild(a);
          a.click();
          window.URL.revokeObjectURL(Url);
          a.remove();
          this.apierror = '';
        }
      },
      error: (err) => {
        this.apierror = 'Download Failed ' + err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }

}
