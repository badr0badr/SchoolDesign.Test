import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {HttpClientModule} from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NotfoundComponent } from './Components/notfound/notfound.component';
import { LoginComponent } from './Components/Auth/login/login.component';
import { FooterComponent } from './Components/footer/footer.component';
import { SigninComponent } from './Components/Auth/signin/signin.component';
import { TeacherHomeComponent } from './Components/Home/teacher-home/teacher-home.component';
import { AddteacherComponent } from './Components/Teacherpages/addteacher/addteacher.component';
import { AddclassComponent } from './Components/Teacherpages/addclass/addclass.component';
import { AddsubjectComponent } from './Components/Teacherpages/addsubject/addsubject.component';
import { AssignteacherComponent } from './Components/Teacherpages/assignteacher/assignteacher.component';
import { EditteacherComponent } from './Components/Teacherpages/editteacher/editteacher.component';
import { DeleteteacherComponent } from './Components/Teacherpages/deleteteacher/deleteteacher.component';
import { AddscoreComponent } from './Components/Teacherpages/addscore/addscore.component';
import { FinishClassDashComponent } from './Components/Dashboard/Maneger/finish-class-dash/finish-class-dash.component';
import { MainTDashComponent } from './Components/Dashboard/Teacher/main-tdash/main-tdash.component';
import { MainMDashComponent } from './Components/Dashboard/Maneger/main-mdash/main-mdash.component';
import { AddexamscoreComponent } from './Components/Teacherpages/addexamscore/addexamscore.component';
import { AbsentstudentsComponent } from './Components/Teacherpages/absentstudents/absentstudents.component';
import { AbsentShowComponent } from './Components/Dashboard/Maneger/absent-show/absent-show.component';
import { WeeklyReportComponent } from './Components/Reports/Teacher/weekly-report/weekly-report.component';
import { MonthlyReportComponent } from './Components/Reports/Teacher/monthly-report/monthly-report.component';
import { TermReportComponent } from './Components/Reports/Teacher/term-report/term-report.component';
import { AvrageReportComponent } from './Components/Reports/Teacher/avrage-report/avrage-report.component';
import { TeacherReportsComponent } from './Components/Reports/Teacher/teacher-reports/teacher-reports.component';
import { ManegerReportsComponent } from './Components/Reports/Maneger/maneger-reports/maneger-reports.component';
import { MaverageReportComponent } from './Components/Reports/Maneger/maverage-report/maverage-report.component';
import { MMonthlyReportComponent } from './Components/Reports/Maneger/mmonthly-report/mmonthly-report.component';
import { MWeeklyReportComponent } from './Components/Reports/Maneger/mweekly-report/mweekly-report.component';
import { MTermReportComponent } from './Components/Reports/Maneger/mterm-report/mterm-report.component';
import { EditstudentscoreComponent } from './Components/Teacherpages/editstudentscore/editstudentscore.component';
import { AbsentstudentsHomeComponent } from './Components/Dashboard/Maneger/absentstudents-home/absentstudents-home.component';
import { SubAbsentstudentsComponent } from './Components/Dashboard/Maneger/sub-absentstudents/sub-absentstudents.component';
import { MStudentMonthlyReportComponent } from './Components/Reports/Maneger/mstudent-monthly-report/mstudent-monthly-report.component';
import { AddPAComponent } from './Components/Managerpages/add-pa/add-pa.component';
import { ProfileComponent } from './Components/Home/profile/profile.component';
import { Behavior5Component } from './Components/Dashboard/Maneger/behavior5/behavior5.component';
import { DeleteStudentComponent } from './Components/Worker/delete-student/delete-student.component';
import { TransferStudentComponent } from './Components/Worker/transfer-student/transfer-student.component';
import { MangeStudentComponent } from './Components/Worker/mange-student/mange-student.component';
import { AddStudentComponent } from './Components/Worker/add-student/add-student.component';
import { EditStudentComponent } from './Components/Worker/edit-student/edit-student.component';
import { FreezeStudentComponent } from './Components/Worker/freeze-student/freeze-student.component';
import { GetAllStudentViewComponent } from './Components/Worker/get-all-student-view/get-all-student-view.component';
import { ChangeStudentAbsentComponent } from './Components/Worker/change-student-absent/change-student-absent.component';
import { AddVacationsComponent } from './Components/Worker/add-vacations/add-vacations.component';
import { ResetPasswordComponent } from './Components/Managerpages/reset-password/reset-password.component';
import { InspictionComponent } from './Components/Managerpages/inspiction/inspiction.component';
import { ManPowerComponent } from './Components/Managerpages/man-power/man-power.component';
import { AddTeacherSubjectsComponent } from './Components/Managerpages/add-teacher-subjects/add-teacher-subjects.component';
import { EditSupervisorComponent } from './Components/Managerpages/edit-supervisor/edit-supervisor.component';
import { AvarageAllMonthsComponent } from './Components/Dashboard/Maneger/avarage-all-months/avarage-all-months.component';
import { SupervisorComponent } from './Components/supervisor/supervisor.component';
import { DirectoratePAComponent } from './Components/directorate-pa/directorate-pa.component';
import { DirectorateSaComponent } from './Components/directorate-sa/directorate-sa.component';
import { DirectorateCoComponent } from './Components/directorate-co/directorate-co.component';
import { DirectorateTgComponent } from './Components/directorate-tg/directorate-tg.component';
import { AdministrationPaComponent } from './Components/administration-pa/administration-pa.component';
import { AdministrationSaComponent } from './Components/administration-sa/administration-sa.component';
import { AdministrationPmComponent } from './Components/administration-pm/administration-pm.component';
import { SupervisorPaComponent } from './Components/supervisor-pa/supervisor-pa.component';
import { SheetsComponent } from './Components/TekStatics/sheets/sheets.component';
import { TekBehaviorComponent } from './Components/TekStatics/tek-behavior/tek-behavior.component';
import { AddAbsentScoreComponent } from './Components/Teacherpages/add-absent-score/add-absent-score.component';
import { SuperPlanComponent } from './Components/Supervisor-work/super-plan/super-plan.component';
import { BudgetComponent } from './Components/Supervisor-work/budget/budget.component';
import { AgzWZyadaComponent } from './Components/Supervisor-work/agz-w-zyada/agz-w-zyada.component';
import { EditTitleComponent } from './Components/Worker/edit-title/edit-title.component';
import { DailysupervesionComponent } from './Components/Supervisor-work/dailysupervesion/dailysupervesion.component';
import { HrozontalAdComponent } from './GoogleAds/hrozontal-ad/hrozontal-ad.component';
import { StudentDetailsComponent } from './Components/Worker/student-details/student-details.component';
import { AddSubjectShareComponent } from './Components/Worker/add-subject-share/add-subject-share.component';
import { MonitoringReviewComponent } from './Components/QualityControl/monitoring-review/monitoring-review.component';
import { GradeReviewComponent } from './Components/QualityControl/grade-review/grade-review.component';
import { AddQualityControlComponent } from './Components/QualityControl/add-quality-control/add-quality-control.component';
import { AssessmentsAndExamsComponent } from './Components/Teacherpages/assessments-and-exams/assessments-and-exams.component';
import { MonitoringStudentProgressComponent } from './Components/Teacherpages/monitoring-student-progress/monitoring-student-progress.component';
import { PreparingExamsComponent } from './Components/Teacherpages/preparing-exams/preparing-exams.component';
import { ExamSettingComponent } from './Components/Control/PreControl/exam-setting/exam-setting.component';
import { AddTeacherToControlComponent } from './Components/Control/FinalControl/add-teacher-to-control/add-teacher-to-control.component';
import { DeleteTeacherFromControlComponent } from './Components/Control/FinalControl/delete-teacher-from-control/delete-teacher-from-control.component';
import { ExamAbsentComponent } from './Components/Control/PreControl/exam-absent/exam-absent.component';
import { AddExamAbsentComponent } from './Components/Teacherpages/add-exam-absent/add-exam-absent.component';
import { MonitoringReviewExamComponent } from './Components/QualityControl/monitoring-review-exam/monitoring-review-exam.component';


@NgModule({
  declarations: [
    AppComponent,
    NotfoundComponent,
    LoginComponent,
    FooterComponent,
    SigninComponent,
    TeacherHomeComponent,
    AddteacherComponent,
    AddclassComponent,
    AddsubjectComponent,
    AssignteacherComponent,
    EditteacherComponent,
    DeleteteacherComponent,
    AddscoreComponent,
    FinishClassDashComponent,
    MainTDashComponent,
    MainMDashComponent,
    AddexamscoreComponent,
    AbsentstudentsComponent,
    AbsentShowComponent,
    WeeklyReportComponent,
    MonthlyReportComponent,
    TermReportComponent,
    AvrageReportComponent,
    TeacherReportsComponent,
    ManegerReportsComponent,
    MaverageReportComponent,
    MMonthlyReportComponent,
    MWeeklyReportComponent,
    MTermReportComponent,
    EditstudentscoreComponent,
    AbsentstudentsHomeComponent,
    SubAbsentstudentsComponent,
    MStudentMonthlyReportComponent,
    AddPAComponent,
    ProfileComponent,
    Behavior5Component,
    DeleteStudentComponent,
    TransferStudentComponent,
    MangeStudentComponent,
    AddStudentComponent,
    EditStudentComponent,
    FreezeStudentComponent,
    GetAllStudentViewComponent,
    ChangeStudentAbsentComponent,
    AddVacationsComponent,
    ResetPasswordComponent,
    InspictionComponent,
    ManPowerComponent,
    AddTeacherSubjectsComponent,
    EditSupervisorComponent,
    AvarageAllMonthsComponent,
    SupervisorComponent,
    DirectoratePAComponent,
    DirectorateSaComponent,
    DirectorateCoComponent,
    DirectorateTgComponent,
    AdministrationPaComponent,
    AdministrationSaComponent,
    AdministrationPmComponent,
    SupervisorPaComponent,
    SheetsComponent,
    TekBehaviorComponent,
    AddAbsentScoreComponent,
    SuperPlanComponent,
    BudgetComponent,
    AgzWZyadaComponent,
    EditTitleComponent,
    DailysupervesionComponent,
    HrozontalAdComponent,
    StudentDetailsComponent,
    AddSubjectShareComponent,
    MonitoringReviewComponent,
    GradeReviewComponent,
    AddQualityControlComponent,
    AssessmentsAndExamsComponent,
    MonitoringStudentProgressComponent,
    PreparingExamsComponent,
    ExamSettingComponent,
    AddTeacherToControlComponent,
    DeleteTeacherFromControlComponent,
    ExamAbsentComponent,
    AddExamAbsentComponent,
    MonitoringReviewExamComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    HttpClientModule,
    CommonModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
