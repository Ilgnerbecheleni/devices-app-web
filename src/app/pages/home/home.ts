import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule,RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
    navbarOpen = signal(false);
  year = new Date().getFullYear();

  toggleNavbar() { this.navbarOpen.update(v => !v); }
  closeNavbar()  { this.navbarOpen.set(false); }
}
