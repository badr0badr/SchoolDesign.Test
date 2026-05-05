import { Component } from '@angular/core';

@Component({
  selector: 'app-absentstudents-home',
  templateUrl: './absentstudents-home.component.html',
  styleUrls: ['./absentstudents-home.component.css']
})
export class AbsentstudentsHomeComponent {
  ReportType:string='';
ChangeReport(ty:string){
this.ReportType=ty;
}
}
