import { Component, Input, SimpleChanges } from '@angular/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { ClassStudentsView, IdNumberNameView } from 'src/app/Interface/score';
import { HelperService } from 'src/app/Services/helper.service';
import { ShareService } from 'src/app/Services/share.service';
import { StudentService } from 'src/app/Services/student.service';

@Component({
  selector: 'app-add-student',
  templateUrl: './add-student.component.html',
  styleUrls: ['./add-student.component.css']
})
export class AddStudentComponent {
  @Input() targetSection: string = ''; // لازم يكون نفس الاسم اللي في الـ HTML
  SectionName: string = '';


  ngOnChanges(changes: SimpleChanges): void {
    if (changes['targetSection']) {
      this.SectionName = changes['targetSection'].currentValue;
    }
  }

  apierror: string = '';
  ClassIds: IdNumberNameView[] = [];
  Students: ClassStudentsView[] = [];
  StudentsData: ClassStudentsView[] = [];
  ClassId: number = 0;
  StudentName: string = '';
  Gender: string = '';
  Religion: string = '';
  Status: string = '';
  constructor(private _StudentService: StudentService, private _Share: ShareService, private _HelperService: HelperService) { }
  private subscription1: Subscription = new Subscription();
  Userdata: User = {} as User;
  ngOnInit(): void {
    this.SectionName = this.targetSection;
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetClasses();
  }
  //////////////All
  GetClasses() {
    this._Share.changeisloading(true);
    let senddata: SendData = { request: this.Userdata.schoolId, token: this.Userdata.token };
    this._HelperService.GetClasses(senddata).subscribe({
      next: (response) => {
        if (response) {
          this.ClassIds = response;
          this._Share.changeisloading(false);
          this.apierror = '';
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
  Getstudents() {
    this._Share.changeisloading(true);
    let senddata: SendData = { request: this.ClassId, token: this.Userdata.token };
    this._StudentService.GetClassStudents(senddata).subscribe({
      next: (response) => {
        if (response) {
          this.Students = response;
          this.StudentsData=[];
          this._Share.changeisloading(false);
          this.apierror = '';
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
  GetstudentsData() {
    this._Share.changeisloading(true);
    let senddata: SendData = { request: this.ClassId, token: this.Userdata.token };
    this._StudentService.GetClassStudents(senddata).subscribe({
      next: (response) => {
        if (response) {
          this.StudentsData = response;
          this.Students=[];
          this._Share.changeisloading(false);
          this.apierror = '';
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
  SaveStudentData() {
    this._Share.changeisloading(true);
    let senddata: SendData = {
      request: this.StudentsData, token: this.Userdata.token
    };
    this._StudentService.EditStudentRange(senddata).subscribe({
      next: (response) => {
        if (response.status === 200) {
          this._Share.changeisloading(false);
          this.Getstudents();
          this.ClassId=0;
        } else {
          this.apierror = response.message;
          this._Share.changeisloading(false);
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    })
  }
  //////////////Add Student
  Isvalid: boolean = true;
  addstudent() {
    this._Share.changeisloading(true);
    let senddata: SendData = {
      request: {
        classId: this.ClassId,
        name: this.StudentName,
        gender: this.Gender,
        religion: this.Religion,
        status: this.Status
      }, token: this.Userdata.token
    };
    console.log(senddata);
    this._StudentService.AddStudent(senddata).subscribe({
      next: (response) => {
        if (response.status === 200) {
          this._Share.changeisloading(false);
          this.Getstudents();
          this.StudentName = '';
          this.Status = '';
          this.Gender = '';
          this.Religion = '';
          alert('تم إضافه الطالب بنجاح ');
        } else {
          this.apierror = response.message;
          this._Share.changeisloading(false);
        }
      },
      error: (err: any) => {
        this.apierror = err.error.message;
        if (err.error.errors) {
          this.apierror += '\n' + Object.values(err.error.errors).flat().join(', ');
        }
        this._Share.changeisloading(false);
      }
    })
  }
  Changevalid() {
    if (this.ClassId == 0 || this.StudentName == '')
      this.Isvalid = true;
    else
      this.Isvalid = false;
  }
  ////////////Change Student Data
  ReligionChange(studentId: number, religion: string) {
    this.StudentsData.forEach(student => {
      if (student.id === studentId) {
        student.religion = religion;
      }
    });
  }
  genderChange(studentId: number, gender: string) {
    this.StudentsData.forEach(student => {
      if (student.id === studentId) {
        student.gender = gender;
      }
    });
  }
  statusChange(studentId: number, status: string) {
    this.StudentsData.forEach(student => {
      if (student.id === studentId) {
        student.status = status;
      }
    });
  }
  margeChange(studentId: number, margeType: string)
  {
    this.StudentsData.forEach(student => {
      if (student.id === studentId) {
        student.margeType = margeType;
      }
    });
  }
}