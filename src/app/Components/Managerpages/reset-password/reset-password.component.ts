import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { User, Users } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { ShareService } from 'src/app/Services/share.service';
import { TeacherService } from 'src/app/Services/teacher.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';


@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent {

  constructor(private _TeacherService: TeacherService, private _Share: ShareService) { }
  Teachers: Users[] = [];
  TeacherId: number = 0;
    Colors:{ NameEng:string,NameAr:string }[]=[
    {NameEng:'Red',NameAr:'أحمر'},
    {NameEng:'Blue',NameAr:'أزرق'},
    {NameEng:'Green',NameAr:'أخضر'},
    {NameEng:'Yellow',NameAr:'أصفر'},
    {NameEng:'Black',NameAr:'أسود'},
    {NameEng:'White',NameAr:'أبيض'},
    {NameEng:'Purple',NameAr:'بنفسجي'},
    {NameEng:'Orange',NameAr:'برتقالي'},
    {NameEng:'Pink',NameAr:'وردي'},
    {NameEng:'Brown',NameAr:'بني'},
    {NameEng:'Gray',NameAr:'رمادي'},
    {NameEng:'Cyan',NameAr:'سماوي'},
    {NameEng:'Magenta',NameAr:'أرجواني'},
    {NameEng:'Lime',NameAr:'ليموني'},
    {NameEng:'Maroon',NameAr:'خمري'},
    {NameEng:'Navy',NameAr:'كحلي'},
    {NameEng:'Olive',NameAr:'زيتي'},
    {NameEng:'Teal',NameAr:'أزرق مخضر'},
    {NameEng:'Silver',NameAr:'فضي'},
    {NameEng:'Gold',NameAr:'ذهبي'},
    {NameEng:'Beige',NameAr:'بيج'},
    {NameEng:'Coral',NameAr:'مرجاني'},
    {NameEng:'Turquoise',NameAr:'فيروزي'},
    {NameEng:'Violet',NameAr:'بنفسجي فاتح'},
    {NameEng:'Indigo',NameAr:'نيلي'},
    {NameEng:'Lavender',NameAr:'لافندر'},
    {NameEng:'Salmon',NameAr:'سلموني'},
    {NameEng:'Chocolate',NameAr:'شوكولاتة'},
    {NameEng:'Crimson',NameAr:'قرمزي'},
    {NameEng:'Khaki',NameAr:'كاكي'},
    {NameEng:'Plum',NameAr:'برقوقي'},
    {NameEng:'Saffron',NameAr:'زعفراني'},
    {NameEng:'Amber',NameAr:'كهرماني'},
    {NameEng:'Mint',NameAr:'نعناعي'},
    {NameEng:'Peach',NameAr:'خوخي'},
    {NameEng:'Ruby',NameAr:'ياقوتي'},
    {NameEng:'Sapphire',NameAr:'ياقوت أزرق'},
    {NameEng:'Emerald',NameAr:'زمردي'},
    {NameEng:'Onyx',NameAr:'أونيكس'},
    {NameEng:'Pearl',NameAr:'لؤلؤي'},
    {NameEng:'Quartz',NameAr:'كوارتز'},
    {NameEng:'Topaz',NameAr:'توباز'},
    {NameEng:'Zircon',NameAr:'زركون'},
    {NameEng:'Citrine',NameAr:'سترين'},
    {NameEng:'Aquamarine',NameAr:'أكوامارين'},
    {NameEng:'Garnet',NameAr:'جارنيت'},
    {NameEng:'Peridot',NameAr:'بيريدوت'},
    {NameEng:'Tourmaline',NameAr:'تورمالين'}
  ];
    loginform: FormGroup = new FormGroup({
      password: new FormControl(null, [Validators.required, Validators.minLength(6)]),
      rePassword: new FormControl(null, [Validators.required, Validators.minLength(6)]),
      Color: new FormControl(null, [Validators.required])
    });
  apierror: string = '';
  Userdata: User = {} as User;
  private subscription1: Subscription = new Subscription();
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetTeachers();
  }
  GetTeachers() {
    this._Share.changeisloading(true);
    let senddata: SendData = { request: this.Userdata.schoolId, token: this.Userdata.token };
    this._TeacherService.GetAllWorkers(senddata).subscribe({
      next: (response) => {
        if (response) {
          this.Teachers = response;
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
  ResetPassword() {
    this._Share.changeisloading(true);
    this.apierror = '';
    let senddata: SendData = { request: this.TeacherId, token: this.Userdata.token };
    this._TeacherService.ResetPassword(senddata).subscribe({
      next: (response) => {
        if (response) {
          this.apierror = response.message;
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
