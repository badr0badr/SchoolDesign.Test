import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { VacationView } from 'src/app/Interface/dashboard';
import { SendData } from 'src/app/Interface/data';
import { DashboardService } from 'src/app/Services/dashboard.service';
import { ShareService } from 'src/app/Services/share.service';

@Component({
  selector: 'app-add-vacations',
  templateUrl: './add-vacations.component.html',
  styleUrls: ['./add-vacations.component.css']
})
export class AddVacationsComponent {
  constructor(private _Share: ShareService, private _DashboardService: DashboardService) { }
  private subscription1: Subscription = new Subscription();
  Userdata: User = {} as User;
  apierror: string = '';
  Vacation: VacationView[] = [];
  StartDate: string = '';
  EndDate: string = '';
  Reason: string = '';
  IsInterval: boolean = false;
  VAlert: boolean = false;
  DeleteVacationId: number = 0;
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetVacations();
  }
  ChangeIsInterval() { this.IsInterval = !this.IsInterval; }
  GetVacations() {
    this._Share.changeisloading(true);
    let SendData = { request: this.Userdata.schoolId, token: this.Userdata.token } as SendData;
    this._DashboardService.GetSchoolVacation(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.Vacation = response;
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
  AddVacation() {
    this._Share.changeisloading(true);
    this.apierror = '';
    let SendData = {
      request: {
        schoolId: this.Userdata.schoolId,
        startDate: this.StartDate,
        endDate: this.IsInterval ? this.EndDate : this.StartDate,
        reason: this.Reason
      },
      token: this.Userdata.token
    } as SendData;
    this._DashboardService.AddSchoolVacation(SendData).subscribe({
      next: (response) => {
        if (response) {
          if (response.status === 200) {
            this.GetVacations();
            this.StartDate = '';
            this.EndDate = '';
            this.Reason = '';
            this.IsInterval = false;
            this.apierror = 'Added Successfully';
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
  ViewAlert(id: number = 0) {
    this.VAlert = !this.VAlert;
    this.DeleteVacationId = id;
  }
  ConfirmDelete() {
    this._Share.changeisloading(true);
    this.apierror = '';
    let SendData = {
      request: {
        schoolId: this.Userdata.schoolId,
        vacationId: this.DeleteVacationId
      },
      token: this.Userdata.token
    } as SendData;
    this._DashboardService.DeleteSchoolVacation(SendData).subscribe({
      next: (response) => {
        if (response) {
          if (response.status === 200) {
            this.GetVacations();
            this.apierror = 'Deleted Successfully';
          }
          else
            this.apierror = response.message;
          this._Share.changeisloading(false);
          this.ViewAlert(0);
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
}
