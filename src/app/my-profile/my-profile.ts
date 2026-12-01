
import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  standalone: true,
  imports: [],
  selector: 'app-my-profile',
  styleUrl: './my-profile.css',
  templateUrl: './my-profile.html',
})
export class MyProfile implements OnInit {

  fullName = '';
  storeName = '';
  email = '';
  phoneNumber = '';
  address = '';
  currency = '';

  role = 'Manager';
  id = 'DV-ADM-001';

  constructor(
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngOnInit(): void {

    if (isPlatformBrowser(this.platformId)) {

      const saveData = localStorage.getItem('storeSettings');

      if (saveData) {

        const settings = JSON.parse(saveData);

        this.fullName = settings.fullName || '';
        this.storeName = settings.storeName || '';
        this.email = settings.email || '';
        this.phoneNumber = settings.phoneNumber || '';
        this.address = settings.address || '';
        this.currency = settings.currency || '';

      }

    }

  }

}
