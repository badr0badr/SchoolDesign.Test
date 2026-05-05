import { Component, OnInit } from '@angular/core';
import { ShareService } from 'src/app/Services/share.service';
@Component({
  selector: 'app-directorate-sa',
  templateUrl: './directorate-sa.component.html',
  styleUrls: ['./directorate-sa.component.css']
})
export class DirectorateSaComponent implements OnInit {

  SectionName: string = '';
  selectedStage: string = '';
  selectedReport: string = ''; // لمتابعة اختيار الدروب ليست

///  تبع التوجيه الفني  ////////////////////////////////////////////
selectedSubject: string = '';
selectedMonth: string = ''; 
selectedSchool: string = '';
///  تبع التوجيه الفني  ////////////////////////////////////////////





  constructor(private _Share: ShareService) { }

  ngOnInit(): void {
    // بنخلي الكومبوننت يراقب الـ Navbar، أول ما تضغط هناك، القيمة هنا تتغير فوراً
    this._Share.HomeSectionName.subscribe((name) => {
      this.SectionName = name;
    });
  }

  toggleStage(stageName: string) {
    // لو ضغطت على نفس المرحلة تاني يقفل الجدول، لو مرحلة جديدة يفتحها
    this.selectedStage = (this.selectedStage === stageName) ? '' : stageName;
  }
  // دالة لتصفير المرحلة لو غيرنا التقرير من الدروب ليست
  onReportChange() {
    this.selectedStage = '';
  }


  //////////////////////////تبع التوجيه الفني ////////////////////////////////////////////
//   selectedStage: string = ''; // تتبع المرحلة المفتوحة (ابتدائي/اعدادي/ثانوي)

// toggleStage(stage: string) {
//   this.selectedStage = (this.selectedStage === stage) ? '' : stage;
// }
toggleSubject(subjectName: string) {
  this.selectedSubject = (this.selectedSubject === subjectName) ? '' : subjectName;
}
onMonthChange() {
  this.selectedSchool = ''; // تصفير المدرسة لو غير الشهر
}

toggleSchool(schoolName: string) {
  this.selectedSchool = (this.selectedSchool === schoolName) ? '' : schoolName;
}
//////////////////////////تبع التوجيه الفني ////////////////////////////////////////////






}
