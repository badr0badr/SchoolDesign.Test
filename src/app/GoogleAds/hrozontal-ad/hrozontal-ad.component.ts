import { Component, AfterViewInit, Input, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-hrozontal-ad',
  templateUrl: './hrozontal-ad.component.html',
  styleUrls: ['./hrozontal-ad.component.css']
})
export class HrozontalAdComponent {
// @Input() adClient = 'ca-pub-3918900644230516'; 
//   @Input() adSlot = ''; 
//   @Input() adFormat = 'auto';
//   @Input() fullWidth = 'true';
//   @Input() minHeight = 250;

//   isLoaded = false;

//   constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

//   ngAfterViewInit() {
//     if (isPlatformBrowser(this.platformId)) {
//       try {
//         ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
//         this.isLoaded = true; 
//       } catch (e) {
//         console.error('AdSense error:', e);
//       }
//     }
//   }
}