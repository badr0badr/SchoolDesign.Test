import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { AllAverageMonthReport, GetAllAverageMonthReport } from 'src/app/Interface/dashboard';
import { SendData } from 'src/app/Interface/data';
import { IdNumberNameView } from 'src/app/Interface/score';
import { DashboardService } from 'src/app/Services/dashboard.service';
import { ShareService } from 'src/app/Services/share.service';

@Component({
  selector: 'app-avarage-all-months',
  templateUrl: './avarage-all-months.component.html',
  styleUrls: ['./avarage-all-months.component.css']
})
export class AvarageAllMonthsComponent {
  constructor(private _Share: ShareService,private _DashboardService: DashboardService) { }
  Months: IdNumberNameView[] = [
    { id: 1, name: 'يناير' },
    { id: 2, name: 'فبراير' },
    { id: 3, name: 'مارس' },
    { id: 4, name: 'ابريل' },
    { id: 5, name: 'مايو' },
    { id: 6, name: 'يونيو' },
    { id: 7, name: 'يوليو' },
    { id: 8, name: 'اغسطس' },
    { id: 9, name: 'سبتمبر' },
    { id: 10, name: 'اكتوبر' },
    { id: 11, name: 'نوفمبر' },
    { id: 12, name: 'ديسمبر' }
  ];
  data: GetAllAverageMonthReport = { 
    reportName: 'Monthly Performance', 
    averageReport: [] 
  };
  subjectNames: string[] = [];
  Month: number = 0;
  private subscription1: Subscription = new Subscription();
  Userdata: User = {} as User;
  apierror: string = '';
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });

  }
  GetData(){
    this._Share.changeisloading(true);
    let SendData = {
      request: {
        month: this.Month,
        SchoolId: this.Userdata.schoolId
      }, token: this.Userdata.token
    } as SendData;
    this._DashboardService.GetAllAverageMonthReportData(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.data = response;
          if (this.data.averageReport.length > 0) {
      // Extract subject names from the first student since they are the same for all
      this.subjectNames = this.data.averageReport[0].report.map(r => r.subjectName);
    }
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
  getSubjectData(student: AllAverageMonthReport, subjectName: string) {
    return student.report.find(s => s.subjectName === subjectName);
  }
}
