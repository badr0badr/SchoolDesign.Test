import { Component, OnInit,Input } from '@angular/core';
import { ShareService } from 'src/app/Services/share.service';

@Component({
  selector: 'app-administration-pm',
  templateUrl: './administration-pm.component.html',
  styleUrls: ['./administration-pm.component.css']
})
export class AdministrationPmComponent implements OnInit{
@Input() targetSection: string = '';
// المتغيرات الجديدة للغيابSectionName: string = ''; 
  selectedStageAttendance: string = ''; 
  SectionName: string = '';
  // داتا المراحل
  attendanceStagesData = [
    { name: 'الابتدائية', total: 1000, present: 950, absent: 50, ratio: 95 },
    { name: 'الإعدادية', total: 600, present: 550, absent: 50, ratio: 91.6 },
    { name: 'الثانوية', total: 400, present: 350, absent: 50, ratio: 87.5 }
  ];

  attendanceSchoolsData: any[] = [];

  // 1. لازم تحقن الخدمة في الـ constructor
  constructor(private _Share: ShareService) { }

  // 2. لازم تشترك في الخدمة عشان قيمة SectionName تتحدث لما تضغط من برا
  ngOnInit(): void {
    this._Share.HomeSectionName.subscribe((name) => {
      this.SectionName = name;
      // ريست للاختيارات لما نغير السيكشن
      this.selectedStageAttendance = ''; 
    });
  }

  selectStageAttendance(stageName: string) {
    this.selectedStageAttendance = stageName;
    
    // محاكاة بيانات المدارس
    this.attendanceSchoolsData = [
      { name: 'مدرسة ' + stageName + ' الأولى', total: 200, present: 180, absent: 20, ratio: 90 },
      { name: 'مدرسة ' + stageName + ' الثانية', total: 200, present: 190, absent: 10, ratio: 95 }
    ];
  }
}
