import { Component } from '@angular/core';

@Component({
  selector: 'app-maneger-reports',
  templateUrl: './maneger-reports.component.html',
  styleUrls: ['./maneger-reports.component.css']
})
export class ManegerReportsComponent {
  ReportType: string = '';
  ChangeReport(ty: string) {
    this.ReportType = ty;
  }
}
