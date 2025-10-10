import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {
  sidebarOpen = signal(true);

  constructor(private router: Router) {}

  toggleSidebar() {
    this.sidebarOpen.update(v => !v);
  }


}
