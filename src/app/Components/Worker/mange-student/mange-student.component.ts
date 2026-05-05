import { Component } from '@angular/core';

@Component({
  selector: 'app-mange-student',
  templateUrl: './mange-student.component.html',
  styleUrls: ['./mange-student.component.css']
})
export class MangeStudentComponent {
  ReportType: string = '';
  ChangeReport(ty: string) {
    this.ReportType = ty;
  }
}
