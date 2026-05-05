import { Component, OnInit } from '@angular/core';
import { ShareService } from 'src/app/Services/share.service';
@Component({
  selector: 'app-directorate-pa',
  templateUrl: './directorate-pa.component.html',
  styleUrls: ['./directorate-pa.component.css']
})
export class DirectoratePAComponent implements OnInit {
SectionName: string = '';


//تبع التنسيق العجز والزياده/////////////////////////////////////////////
selectedStage: string = '';
selectedSubject: string = '';
//تبع التنسيق العجز والزياده /////////////////////////////////////////////


  constructor(private _Share: ShareService) { }

  ngOnInit(): void {
    // بنخلي الكومبوننت يراقب الـ Navbar، أول ما تضغط هناك، القيمة هنا تتغير فوراً
    this._Share.HomeSectionName.subscribe((name) => {
      this.SectionName = name;
    });
  }



//تبع التنسيق العجز والزياده/////////////////////////////////////////////

getRowClass(gap: number): string {
  if (gap === 0) return 'table-warning'; // أصفر (اكتفاء)
  if (gap > 0) return 'table-success';   // أخضر (زيادة)
  return 'table-danger';                 // أحمر (عجز)
}

toggleSubject(subject: string) {
  this.selectedSubject = (this.selectedSubject === subject) ? '' : subject;
}
//تبع التنسيق العجز والزياده/////////////////////////////////////////////




}




