
import { Router, RouterOutlet } from '@angular/router';
import { NgModule } from '@angular/core'
import { CommonModule } from '@angular/common'
import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Form, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-header',
   imports: [RouterOutlet, CommonModule],
  templateUrl: './header.html',
  styleUrls: ['./header.scss']
})
export class Header {
  isCollapsed = false;
  userName: string | null = 'Admin User'; // replace with real auth value

  constructor(private router: Router) {}

  toggle() {
    this.isCollapsed = !this.isCollapsed;
  }

  logoff() {
    // TODO: call auth service to log out
    this.userName = null;
    this.router.navigate(['/login']);
  }
}
