import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-administration-pa',
  templateUrl: './administration-pa.component.html',
  styleUrls: ['./administration-pa.component.css']
})
export class AdministrationPaComponent {

  @Input() targetSection: string = '';
  SectionName: string = '';
statTab: string = 'general';


generalStats: any[] = []; 
  stageStats: any[] = [];   
  schoolStats: any[] = [];  

transferRequests = [
    { id: 1, name: 'أحمد محمد علي', from: 'مدرسة الأمل الابتدائية', to: 'مدرسة الشهيد فريد', type: 'نقل' },
    { id: 2, name: 'سارة محمود حسن', from: 'مدرسة السيدة خديجة', to: 'مدرسة النهضة', type: 'ندب كلي' }
  ];
  processAction(id: number, status: string) {
    if (status === 'approve') {
      console.log(`تمت الموافقة على الطلب رقم ${id}`);
    } else {
      console.log(`تم رفض الطلب رقم ${id}`);
    }
  }
  ChangSection(name: string) {
    this.SectionName = name;
    console.log("Section changed to: ", name);
  }

  gapData: any[] = [
    { job: 'معلم خبير', count: 10, quota: 16, totalLessons: 160 },
    { job: 'معلم أول أ', count: 15, quota: 18, totalLessons: 270 }
  ];




}
