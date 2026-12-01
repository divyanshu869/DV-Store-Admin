import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule,  } from '@angular/forms';
import { Router } from '@angular/router';



@Component({
  imports: [RouterLink,  FormsModule],
  selector: 'app-settings',
  styleUrl: './settings.css',
  templateUrl: './settings.html',
})
export class Settings {
  storeName ='';
  fullName ='';
  email ="";
  phoneNumber = '';
  address ='';
  currency ='';

  constructor(private router:Router){}

  signout (){
    localStorage.removeItem("loggedInUser");
    this.router.navigate(['/login']);
  }

  saveChanges(){
    const settings = {
      storeName: this.storeName,
      email: this.email,
      fullName: this.fullName,
      phoneNumber:this.phoneNumber,
      address: this.address,
      currency: this.currency
    };

    localStorage.setItem('storeSettings', JSON.stringify(settings));
    alert('setting saved successfully!');
  }

  
}
