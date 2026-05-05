import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { LogIn, User, Users } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { AuthService } from 'src/app/Services/auth.service';
import { ShareService } from 'src/app/Services/share.service';

@Component({
  selector: 'app-signin',
  templateUrl: './signin.component.html',
  styleUrls: ['./signin.component.css']
})
export class SigninComponent {
  apierror: string = '';
  SchoolId: number = 0;
  isloading: boolean = false;
  users: Users[] = []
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
  Schools: { id: number, name: string, teachers: Users[] }[] = [];
  loginform: FormGroup = new FormGroup({
    password: new FormControl(null, [Validators.required, Validators.minLength(6)]),
    rePassword: new FormControl(null, [Validators.required, Validators.minLength(6)]),
    Color: new FormControl(null, [Validators.required])
  });
  loginformdata: LogIn = undefined!;
  constructor(private _AuthService: AuthService, private _Router: Router, private _Share: ShareService) { }
  Userdata: User = {} as User;
  private subscription1: Subscription = new Subscription();
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    if(this.Userdata.id==undefined)
      this._Router.navigate(['/login']);
  }
  submitlogin(dataform: FormGroup) {
    let loginformdata = {
      id: this.Userdata.id as number,
      password: dataform.value.password as string,
      rePassword: dataform.value.rePassword as string,
      color:dataform.value.Color as string
    };
    this.isloading = true;
    if (dataform.valid) {
      let senddata: SendData = { request: loginformdata, token: this.Userdata.token };
      this._AuthService.Signin(senddata).subscribe({
        next: (response) => {
          if (response) {
            if (response.status === 200) {
              alert('تم الحفظ بنجاح');
              //this._Share.changeCanSignin(false);
              this.isloading = false;
              this._Router.navigate(['/login']);
            }
            else if(response.status === 600)
            {
              alert('يجب إعادة تسجيل الدخول');
              this._Router.navigate(['/login']);
            }
             else {
              this.apierror = response.message;
              this.isloading = false;
            }
          }
        },
        error: (err: any) => {
          this.apierror = err.error.message;
          this.isloading = false;
        }
      })
    }
  }
}
