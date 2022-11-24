import { Component, OnInit, Input } from '@angular/core';

export type Config = {
  // selector?: String,
  multi?: boolean
};

export type Menu = {
  name: string,
  iconClass: string,
  active: boolean,
  url: string,
  submenu: { name: string, url: string }[],
  dropClass: string
  urlClass: string
}

export type User = {
  name: string,
  iconClass: string,
  active: boolean,
  url: string,
  submenu: { name: string, url: string }[],
  dropClass: string
  urlClass: string
}

export interface RouteInfoMain {
  path: string;
  title: string;
  icon: string;
  class: string;
}

export const ROUTES: RouteInfoMain[] = [
  //{ path: '/dashboard',     title: 'Dashboard',         icon:'nc-bank',       class: '', },
  // { path: '/icons',         title: 'Icons',             icon:'nc-diamond',    class: '' },
  // { path: '/maps',          title: 'Maps',              icon:'nc-pin-3',      class: '' },
  // { path: '/notifications', title: 'Notifications',     icon:'nc-bell-55',    class: '' },
  // { path: '/user',          title: 'User Profile',      icon:'nc-single-02',  class: '' },
  // { path: '/table',         title: 'Table List',        icon:'nc-tile-56',    class: '' },
  // { path: '/typography',    title: 'Typography',        icon:'nc-caps-small', class: '' },
  //{ path: '/product-catalog',     title: 'Product-Catalog',         icon:'nc-badge',       class: '' },
  //{ path: '/orders',     title: 'Orders',         icon:'nc-badge',       class: '' },
  //{ path: '/product-Q&A',     title: 'Product-Q&A',     icon:'nc-badge',       class: '' },
  //  { path: '/add-product',     title: 'Add Product',     icon:'nc-badge',       class: '' },
  //  { path: '/view-question',     title: 'View Question',     icon:'nc-badge',       class: '' },
];

@Component({
  moduleId: module.id,
  selector: 'sidebar-cmp',
  templateUrl: 'sidebar.component.html',
})

export class SidebarComponent implements OnInit {
  currentUser: any;
  userRole: any;
  // @Input() options;
  // @Input() menus: Menu[];
  config: Config;
  //public menuItems: any[];
  ngOnInit() {
    //  this.menuItems = ROUTES.filter(menuItem => menuItem);
    this.config = this.mergeConfig(this.options);
    this.currentUser = JSON.parse(localStorage.getItem('currentUser'));
    this.userRole = this.currentUser.user.role_type;
    console.log(this.userRole);
  }

  // setAll(event:any) {
  //     var acc = document.getElementsByClassName("accordion");
  //     var i;

  //     for (i = 0; i < acc.length; i++) {
  //     acc[i].addEventListener("click", function() {
  //         this.classList.toggle("active");
  //         var panel = this.nextElementSibling;
  //         if (panel.style.maxHeight) {
  //         panel.style.maxHeight = null;
  //         } else {
  //         panel.style.maxHeight = panel.scrollHeight + "px";
  //         } 
  //     });
  //     }
  // }

  mergeConfig(options: Config) {
    // 기본 옵션
    const config = {
      // selector: '#accordion',
      multi: true
    };

    return { ...config, ...options };
  }

  toggle(index: number) {
    if (!this.config.multi) {
      this.menus.filter(
        (menu, i) => i !== index && menu.active
      ).forEach(menu => menu.active = !menu.active);
    }

    // Menu의 active를 반전
    this.menus[index].active = !this.menus[index].active;

  }

  toggleUser(index: number) {
    if (!this.config.multi) {
      this.users.filter(
        (user, i) => i !== index && user.active
      ).forEach(user => user.active = !user.active);
    }

    // Menu의 active를 반전
    this.users[index].active = !this.users[index].active;
    
  }



  options: Config = { multi: false };

  users: User[] = [
    {
      dropClass: 'fa fa-chevron-down',
      urlClass: '',
      name: 'Users',
      iconClass: 'fa fa-user-circle-o',
      active: false,
      url: '/Airtel/airtel_trivia_admin/dist/#/users',
      submenu: [
        { name: 'Active User', url: '/Airtel/airtel_trivia_admin/dist/#/active-users' },
        { name: 'InActive User', url: '/Airtel/airtel_trivia_admin/dist/#/inactive-users' },
      ]
    },
  ]

  menus: Menu[] = [
    {
      dropClass: '',
      urlClass: '',
      name: 'Dashboard',
      iconClass: 'fa fa-tachometer',
      active: false,
      url: '/Airtel/airtel_trivia_admin/dist/#/dashboard',
      submenu: []
    },
    {
      dropClass: '',
      urlClass: '',
      name: 'Users',
      iconClass: 'fa fa-user-circle-o',
      active: false,
      url: '/Airtel/airtel_trivia_admin/dist/#/users',
      submenu: []
    },
    {
      dropClass: 'fa fa-chevron-down',
      urlClass: 'hideurl',
      name: 'Province',
      iconClass: 'fa fa-graduation-cap',
      active: false,
      url: '',
      submenu: [
        { name: 'Add Province', url: '/Airtel/airtel_trivia_admin/dist/#/add-province' },
        { name: 'View Province', url: '/Airtel/airtel_trivia_admin/dist/#/view-province' },
      ]
    },
    {
      dropClass: 'fa fa-chevron-down',
      urlClass: 'hideurl',
      name: 'District',
      iconClass: 'fa fa-graduation-cap',
      active: false,
      url: '',
      submenu: [
        { name: 'Add District', url: '/Airtel/airtel_trivia_admin/dist/#/add-district' },
        { name: 'View District', url: '/Airtel/airtel_trivia_admin/dist/#/view-district' },
      ]
    },
    {
      dropClass: 'fa fa-chevron-down',
      urlClass: 'hideurl',
      name: 'Commune',
      iconClass: 'fa fa-graduation-cap',
      active: false,
      url: '',
      submenu: [
        { name: 'Add Commune', url: '/Airtel/airtel_trivia_admin/dist/#/add-commune' },
        { name: 'View Commune', url: '/Airtel/airtel_trivia_admin/dist/#/view-commune' },
      ]
    },
    {
      dropClass: 'fa fa-chevron-down',
      urlClass: 'hideurl',
      name: 'School',
      iconClass: 'fa fa-graduation-cap',
      active: false,
      url: '',
      submenu: [
        { name: 'Add School', url: '/Airtel/airtel_trivia_admin/dist/#/add-school' },
        { name: 'View School', url: '/Airtel/airtel_trivia_admin/dist/#/view-school' },
      ]
    },
    {
      dropClass: 'fa fa-chevron-down',
      urlClass: 'hideurl',
      name: 'Class',
      iconClass: 'fa fa-graduation-cap',
      active: false,
      url: '',
      submenu: [
        { name: 'Add Class', url: '/Airtel/airtel_trivia_admin/dist/#/add-class' },
        { name: 'View Class', url: '/Airtel/airtel_trivia_admin/dist/#/view-class' },
      ]
    },
    {
      dropClass: 'fa fa-chevron-down',
      urlClass: 'hideurl',
      name: 'Teacher Category',
      iconClass: 'fa fa-graduation-cap',
      active: false,
      url: '',
      submenu: [
        { name: 'Add Category', url: '/Airtel/airtel_trivia_admin/dist/#/add-teacher-category' },
        { name: 'View Category', url: '/Airtel/airtel_trivia_admin/dist/#/view-teacher-category' },
      ]
    },
    {
      dropClass: 'fa fa-chevron-down',
      urlClass: 'hideurl',
      name: 'Category',
      iconClass: 'fa fa-indent',
      active: false,
      url: '',
      submenu: [
        { name: 'Add Category', url: '/Airtel/airtel_trivia_admin/dist/#/add-category' },
        { name: 'View Category', url: '/Airtel/airtel_trivia_admin/dist/#/view-category' },
      ]
    },
    {
      dropClass: 'fa fa-chevron-down',
      urlClass: 'hideurl',
      name: 'Question & Answer',
      iconClass: 'fa fa-question-circle',
      active: false,
      url: '',
      submenu: [
        { name: 'Add Q&A', url: '/Airtel/airtel_trivia_admin/dist/#/add-que' },
        { name: 'View Q&A', url: '/Airtel/airtel_trivia_admin/dist/#/view-question' }
      ]
    },
    {
      dropClass: 'fa fa-chevron-down',
      urlClass: 'hideurl',
      name: 'Campaign',
      iconClass: 'fa fa-indent',
      active: false,
      url: '',
      submenu: [
        { name: 'Add Campaign', url: '/Airtel/airtel_trivia_admin/dist/#/add-campaign' },
        { name: 'View Campaign', url: '/Airtel/airtel_trivia_admin/dist/#/view-campaign' },
      ]
    },
    {
      dropClass: 'fa fa-chevron-down',
      urlClass: 'hideurl',
      name: 'Campaign Question',
      iconClass: 'fa fa-question-circle',
      active: false,
      url: '',
      submenu: [
        { name: 'Add Que', url: '/Airtel/airtel_trivia_admin/dist/#/add-que-campaign' },
        { name: 'View Que', url: '/Airtel/airtel_trivia_admin/dist/#/view-que-campaign' }
      ]
    },
    {
      dropClass: '',
      urlClass: '',
      name: 'Special Campaign',
      iconClass: 'fa fa-indent',
      active: false,
      url: '/Airtel/airtel_trivia_admin/dist/#/special-camp-users',
      submenu: []
    },
    // {
    //   dropClass: 'fa fa-chevron-down',
    //   urlClass: 'hideurl',
    //   name: 'Reporting',
    //   iconClass: 'fa fa-info-circle',
    //   active: false,
    //   url: '',
    //   submenu: [
    //     { name: 'School', url: '/airtel_trivia_admin/dist/#/report-by-school' },
    //     { name: 'Class', url: '' }
    //   ]
    // }
  ];


}
