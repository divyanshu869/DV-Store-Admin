
import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-layout',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})
export class Layout {

  isSiderOpen = true;

  constructor(public router: Router) {}

  toggleSidebar(): void {
    this.isSiderOpen = !this.isSiderOpen;
  }

}
