import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { PreparingExam } from 'src/app/Interface/teacher';
import { HelperService } from 'src/app/Services/helper.service';
import { ReportsService } from 'src/app/Services/reports.service';
import { ShareService } from 'src/app/Services/share.service';


@Component({
  selector: 'app-preparing-exams',
  templateUrl: './preparing-exams.component.html',
  styleUrls: ['./preparing-exams.component.css']
})
export class PreparingExamsComponent {
  ClassNames: string[] = [];
  Classname: string = '';
  modelnumber: number = 0;
  ModelsView: PreparingExam = undefined!;

  constructor(private _Share: ShareService, private _ReportsService: ReportsService, private _HelperService: HelperService) { }
  Userdata: User = {} as User;
  private subscription1: Subscription = new Subscription();
  apierror: string = '';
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


  GetTablePreparingExam() {
    if (this.Classname === '' || this.modelnumber === 0) {
      alert('يجب اختيار الصف وعدد النماذج معاً');
      return;
    }
    this._Share.changeisloading(true);
    let SendData = {
      request: {
        schoolId: this.Userdata.schoolId,
        className: this.Classname,
        exams: this.modelnumber
      }, token: this.Userdata.token
    } as SendData;
    this._ReportsService.PreparingExam(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.ModelsView = response;
          this.FileName=response.reportName;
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



  // total 
  sumColumn(property: string): number {
    return this.ModelsView.classes.reduce((acc: number, obj: any) => acc + (Number(obj[property]) || 0), 0);
  }
  sumModelsColumn(index: number): number {
    return this.ModelsView.classes.reduce((acc: number, obj: any) => acc + (Number(obj.models[index]) || 0), 0);
  }
  FileName:string='';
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
