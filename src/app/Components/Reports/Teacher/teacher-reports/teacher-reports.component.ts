import { Component } from '@angular/core';

@Component({
  selector: 'app-teacher-reports',
  templateUrl: './teacher-reports.component.html',
  styleUrls: ['./teacher-reports.component.css']
})
export class TeacherReportsComponent {
  ReportType:string='';
ChangeReport(ty:string){
this.ReportType=ty;
}
}
