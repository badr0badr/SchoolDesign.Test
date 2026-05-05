import { Component, OnInit, Input } from '@angular/core';
import { ShareService } from 'src/app/Services/share.service';

@Component({
  selector: 'app-administration-sa',
  templateUrl: './administration-sa.component.html',
  styleUrls: ['./administration-sa.component.css']
})
export class AdministrationSaComponent implements OnInit {

  @Input() targetSection: string = ''; 

  SectionName: string = 'sa-stats'; 
  selectedReport: string = '';      
  selectedStage: string = '';       
  selectedSchool: string = '';  
    studentTransfers: any[] = []; 

    

  stagesData: any[] = [
    { name: 'الابتدائية', new: 100, old: 20, frozen: 10, total: 130, male: 65, female: 65, muslim: 120, christian: 10 },
    { name: 'الإعدادية', new: 80, old: 10, frozen: 5, total: 95, male: 50, female: 45, muslim: 85, christian: 10 },
    { name: 'الثانوية', new: 60, old: 5, frozen: 2, total: 67, male: 30, female: 37, muslim: 60, christian: 7 }
  ];

  schoolsList: any[] = [];
  gradesData: any[] = [];
  successData: any[] = [];

  constructor(private _Share: ShareService) { }

  ngOnInit(): void {
    this._Share.HomeSectionName.subscribe((name) => {
      this.SectionName = name;
    });
  }

  onReportChange() {
    this.resetSelection();
  }

  resetSelection() {
    this.selectedStage = '';
    this.selectedSchool = '';
    this.schoolsList = [];
    this.gradesData = [];
    this.successData = [];
  }

  selectStage(stageName: string) {
    this.selectedStage = stageName;
    this.selectedSchool = ''; 
    this.gradesData = [];
    this.successData = [];
    
    this.schoolsList = [
      { name: 'مدرسة ' + stageName + ' التجريبية', studentCount: 400, classes: 10 },
      { name: 'مدرسة ' + stageName + ' الحديثة', studentCount: 350, classes: 8 }
    ];
  }

  selectSchool(schoolName: string) {
    this.selectedSchool = schoolName;

    if (this.selectedReport === 'census') {
      this.gradesData = [
        { name: 'الصف الأول', new: 40, old: 5, frozen: 0, total: 45, male: 25, female: 20, muslim: 40, christian: 5 },
        { name: 'الصف الثاني', new: 35, old: 2, frozen: 1, total: 38, male: 18, female: 20, muslim: 35, christian: 3 }
      ];
    } else if (this.selectedReport === 'success') {
      this.successData = [
        { grade: 'الصف الأول', subject: 'اللغة العربية', percent: 98 },
        { grade: 'الصف الأول', subject: 'الرياضيات', percent: 92 },
        { grade: 'الصف الثاني', subject: 'اللغة العربية', percent: 95 },
        { grade: 'الصف الثاني', subject: 'العلوم', percent: 89 }
      ];
    }
  }

  toggleStage(stageName: string) {
    this.selectStage(stageName);
  }


}