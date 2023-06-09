import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { MegaMenuItem, MenuItem, MessageService } from 'primeng/api';
import { filter } from 'rxjs';
import { AuthService } from '../../../auth/auth.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  items: MenuItem[] = [];
  @Input() set setitems(items: MenuItem[]) {
    this.items = items;
    if (items?.length === 0 || !items) {
      this.items = [
        {
          label: 'Home',
          command: () => {
            this.router.navigateByUrl('/fimpo/home');
          }
        },
        {
          label: 'Company',
          command: () => {
            // this.router.navigateByUrl('/landing-page');
          }
        },
        {
          label: 'About',
          // icon: 'pi pi-fw pi-pencil',
        },
        {
          label: 'Careers',
          command: () => {
            // this.router.navigateByUrl('/landing-page');
          }
        },
        {
          label: 'Investment',
          command: () => {
            // this.router.navigateByUrl('/landing-page');
          }
        },
      ];
    }
  }
  userMenu: any[] = [];
  mega: MegaMenuItem[] = [];
  image = '../../../../assets/images/alan.png';
  selectedCity: any;
  @Input() page!: string;
  isLogin = false;
  isMaps = false;

  constructor(
    private messageService: MessageService,
    private router: Router,
    private authService: AuthService,
    private activeRoute: ActivatedRoute
  ) { }

  ngOnInit(): void {

    // this.authService.userId.subscribe(userId => {
    //   if (userId) {
    //   }
    // })

    this.router.events
      .pipe(
        filter(e => e instanceof NavigationEnd)
      )
      .subscribe((e: any) => {
        const url: string = e.url;
        this.isLogin = !!url.includes('login');
      });

    this.isLogin = !!this.router.url.includes('login');

    this.userMenu = [
      {
        label: 'Account',
        icon: 'pi pi-user',
        command: () => {
          this.router.navigateByUrl('/profile/account');
        },

      }
    ];
  }

  update() {
    this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Data Updated' });
  }
}

