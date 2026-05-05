import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { IdNumberNameView } from 'src/app/Interface/score';
import { GetAvrageView, GetAvrageViewDetails } from 'src/app/Interface/teacher';
import { HelperService } from 'src/app/Services/helper.service';
import { ReportsService } from 'src/app/Services/reports.service';
import { ShareService } from 'src/app/Services/share.service';

@Component({
  selector: 'app-monitoring-student-progress',
  templateUrl: './monitoring-student-progress.component.html',
  styleUrls: ['./monitoring-student-progress.component.css']
})
export class MonitoringStudentProgressComponent {
  ClassNames: string[] = [];
  Classname: string = '';
  TableView: GetAvrageView = undefined!;
  TableDetailsView: GetAvrageViewDetails = undefined!;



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
  RestTables(){
    this.TableView=undefined!;
    this.TableDetailsView=undefined!;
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
  GetTable() {
    if (this.Classname === '') {
      alert('يجب اختيار الصف');
      return;
    }
    this._Share.changeisloading(true);
    let SendData = {
      request: {
        schoolId: this.Userdata.schoolId,
        className: this.Classname
      }, token: this.Userdata.token
    } as SendData;
    this._ReportsService.GetAvrageView(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.TableView = response;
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
  GetDetails(cid: number, sid: number) {
    this._Share.changeisloading(true);
    let SendData = {
      request: {
        classId: cid,
        subjectId: sid
      }, token: this.Userdata.token
    } as SendData;
    console.log(SendData)
    this._ReportsService.GetClassAvrageView(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.TableDetailsView = response;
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
}
