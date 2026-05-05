import { Component, OnInit} from '@angular/core';
// import { Router } from '@angular/router';
// import { Subscription } from 'rxjs';
// import { AuthService } from 'src/app/Services/auth.service';
// import { ShareService } from 'src/app/Services/share.service';
// import { SupervisorService } from 'src/app/Services/supervisor.service';

@Component({
  selector: 'app-supervisor',
  templateUrl: './supervisor.component.html',
  styleUrls: ['./supervisor.component.css']
})
export class SupervisorComponent {
//  constructor(private _Share: ShareService, private _Router: Router, private _AuthService: AuthService) { }
//   private subscription1: Subscription = new Subscription();   //home section
//   private subscription2: Subscription = new Subscription();   //user
//   private subscription3: Subscription = new Subscription();   //isloading


//    SectionName: string = '';
//    teachers: any[] = [];
//    stages: any[] = [];
//    assignedSupervisors: any[] = [];
//    selectedTeacher: any = null;

// authData = {
//     token: localStorage.getItem('token') || "", 
//     request: 0
//   };

//  newAssignment = {
//     teacherId: null,
//     stageName: '',
//     subjectName: '',
//     quota: 0
//   };

//   ngOnInit(): void {
//     if (!localStorage.getItem('token')) {
//       this._Router.navigate(['/login']);
//       return;
//     }
//     this.subscription1 = this._Share.HomeSectionName.subscribe((section) => {
//       this.SectionName = section;
//     });
//     this.subscription2 = this._Share.UserData.subscribe((user) => {
//     });
//     this.subscription3 = this._Share.isloading.subscribe((loading) => {
//     });
//     this.loadInitialData();
//     this.ChangSection('Supervisor');
//   }

//   loadInitialData() {
//     this._SupervisorService.getSupervisionData(this.authData.token, this.authData.request).subscribe({
//       next: (res: any) => {
//         this.teachers = res.teachers; 
//         this.stages = res.stages;
//       },
//       error: (err: any) => console.error("  حدث خطأ أثناء التحميل ", err)
//     });
//   }

//   onTeacherSelect() {
//     this.selectedTeacher = this.teachers.find(t => t.id == this.newAssignment.teacherId);
//   }

//   addSupervisor() {
//     if (this.newAssignment.teacherId && this.newAssignment.stageName) {
//       this._SupervisorService.postAssignment(this.newAssignment, this.authData.token).subscribe({
//         next: (res: any) => {
//           this.assignedSupervisors.push(res.data); 
//           alert("تم تعيين المشرف بنجاح");
//         },
//         error: (err: any) => alert(" خطأ أثناء الحفظ")
//       });
//     } else {
//       alert("برجاء ملء البيانات الأساسية (المعلم والفصل)");
//     }
//   }

//   ChangSection(section: string) {
//     this._Share.changeHomeSectionName(section);
//   }

//   Logout() {
//     this._AuthService.logout();
//   }


}