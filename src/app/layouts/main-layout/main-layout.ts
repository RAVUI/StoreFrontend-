import {
  Component,
  inject,
  OnInit,
  ElementRef,
  HostListener
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  Router,
  RouterLink,
  RouterOutlet,
  NavigationEnd
} from '@angular/router';

import { filter } from 'rxjs';

import { AuthService }
from '../../services/auth.service';

@Component({
  selector: 'app-main-layout',

  standalone: true,

  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink
  ],

  templateUrl: './main-layout.html',

  styleUrl: './main-layout.css'
})
export class MainLayout implements OnInit {

  private authService =
  inject(AuthService);

  private router =
  inject(Router);

  private elementRef =
  inject(ElementRef);

  userName =
  'Guest User';

  userEmail =
  'guest@storeflow.com';

  isLoggedIn = false;

  showPopover = false;

  ngOnInit(): void {

    this.loadUser();

    this.router.events
    .pipe(
      filter(
        event =>
        event instanceof NavigationEnd
      )
    )
    .subscribe(() => {

      this.loadUser();

    });

  }

  loadUser() {

    const user =
    this.authService.getUser();

    if (user) {

      this.userName =
      user.name ||
      'User';

      this.userEmail =
      user.email ||
      'No Email';

      this.isLoggedIn = true;

      return;

    }

    this.userName =
    'Guest User';

    this.userEmail =
    'guest@storeflow.com';

    this.isLoggedIn = false;

  }

  getAvatarLetter(): string {

    if (
      this.userName &&
      this.userName.trim().length > 0 &&
      this.userName !== 'User'
    ) {

      return this.userName
      .charAt(0)
      .toUpperCase();

    }

    if (
      this.userEmail &&
      this.userEmail.trim().length > 0 &&
      this.userEmail !== 'No Email'
    ) {

      return this.userEmail
      .charAt(0)
      .toUpperCase();

    }

    return 'G';

  }

  togglePopover(
    event: MouseEvent
  ) {

    event.stopPropagation();

    this.showPopover =
    !this.showPopover;

  }

  @HostListener(
    'document:click',
    ['$event']
  )
  onDocumentClick(
    event: MouseEvent
  ) {

    const clickedInside =
    this.elementRef
    .nativeElement
    .contains(
      event.target
    );

    if (!clickedInside) {

      this.showPopover = false;

    }

  }

  logout() {

    this.authService
    .clearStorage();

    this.showPopover = false;

    this.userName =
    'Guest User';

    this.userEmail =
    'guest@storeflow.com';

    this.isLoggedIn = false;

    this.router.navigate([
      '/'
    ]);

  }

  goToCart() {

    if (!this.isLoggedIn) {

      this.router.navigate([
        '/login'
      ]);

      return;

    }

    this.router.navigate([
      '/cart'
    ]);

  }

}