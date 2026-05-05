import { Component, ElementRef, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { ScoreForPreAbsentData } from 'src/app/Interface/score';
import { HelperService } from 'src/app/Services/helper.service';
import { ScoreService } from 'src/app/Services/score.service';
import { ShareService } from 'src/app/Services/share.service';

@Component({
  selector: 'app-add-absent-score',
  templateUrl: './add-absent-score.component.html',
  styleUrls: ['./add-absent-score.component.css']
})
export class AddAbsentScoreComponent {
  constructor(private _Share: ShareService, private _HelperService: HelperService, private _ScoreService: ScoreService) { }
  apierror: string = '';
  IsUpdating: boolean = false;
  IsValid: boolean = false;
  ScoreData: ScoreForPreAbsentData[] = [];
  Data: ScoreForPreAbsentData = undefined!;
  Userdata: User = {} as User;
  private subscription1: Subscription = new Subscription();
  @ViewChild('targetElement') target!: ElementRef;
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetScoreData();
  }
  GetScoreData() {
    this._Share.changeisloading(true);
    let SendData = {
      request: {
        schoolId: this.Userdata.schoolId,
        teacherId: this.Userdata.id,
      }, token: this.Userdata.token
    } as SendData;
    this._ScoreService.ScoreForPreAbsent(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.ScoreData = response;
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
  ShowStudentData(increment: number) {
    this.Data = this.ScoreData[increment];
    this.IsUpdating = true;
    if (this.target) {
      this.target.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'nearest' });
    }
  }
  ChangeIsValid() {
    if (this.Data.level === 1) {
      if (this.Data.classwork < 0 || this.Data.classwork > 20) {
        this.IsValid = false;
        return;
      }
      if (this.Data.homework < 0 || this.Data.homework > 20) {
        this.IsValid = false;
        return;
      }
      if (this.Data.review < 0 || this.Data.review > 20) {
        this.IsValid = false;
        return;
      }
      if (this.Data.oral < 0 || this.Data.oral > 10) {
        this.IsValid = false;
        return;
      }
      if (this.Data.activity < 0 || this.Data.activity > 20) {
        this.IsValid = false;
        return;
      }
      if (this.Data.missions < 0 || this.Data.missions > 5) {
        this.IsValid = false;
        return;
      }
      if (this.Data.behavior < 0 || this.Data.behavior > 5) {
        this.IsValid = false;
        return;
      }
    }
    if (this.Data.level === 2) {
      if (this.Data.review < 0 || this.Data.review > 5) {
        this.IsValid = false;
        return;
      }
      if (this.Data.homework < 0 || this.Data.homework > 5) {
        this.IsValid = false;
        return;
      }
      if (this.Data.behavior < 0 || this.Data.behavior > 5) {
        this.IsValid = false;
        return;
      }
      if (this.Data.missions < 0 || this.Data.missions > 10) {
        this.IsValid = false;
        return;
      }
      if (this.Data.activity < 0 || this.Data.activity > 5) {
        this.IsValid = false;
        return;
      }
    }
    if (this.Data.level === 3) {
      if (this.Data.review < 0 || this.Data.review > 20) {
        this.IsValid = false;
        return;
      }
      if (this.Data.homework < 0 || this.Data.homework > 10) {
        this.IsValid = false;
        return;
      }
      if (this.Data.behavior < 0 || this.Data.behavior > 10) {
        this.IsValid = false;
        return;
      }
    }
    if (this.Data.level === 4) {
      if (this.Data.review < 0 || this.Data.review > 20) {
        this.IsValid = false;
        return;
      }
      if (this.Data.homework < 0 || this.Data.homework > 10) {
        this.IsValid = false;
        return;
      }
    }
    if (this.Data.level === 0)
      this.IsValid = false;
    else
      this.IsValid = true;
  }
  SaveScore() {
    this._Share.changeisloading(true);
    let SendData = {
      request: {
        studentScoreDataId: this.Data.scoreId,
        isPreAbsent:false,
        review:this.Data.review,
        homework:this.Data.homework,
        behavior:this.Data.behavior,
        activity:this.Data.activity,
        missions:this.Data.missions,
        oral:this.Data.oral,
        classwork:this.Data.classwork,
      }, token: this.Userdata.token
    } as SendData;
    this._ScoreService.EditStudentScore(SendData).subscribe({
      next: (response) => {
        if (response) {
          if (response.status === 200) {
            this.apierror = '';
            alert('تم حفظ الدرجات بنجاح');
            this.GetScoreData();
            this.IsUpdating = false;
          }
          else this.apierror = response.message;
          this._Share.changeisloading(false);
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
}