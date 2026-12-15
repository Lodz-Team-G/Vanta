import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Components } from './admin/admin-layout/components/components';
import { AdminLayout } from './admin/admin-layout/admin-layout';
import { Admin } from './admin/admin';
import { AppFooter } from './app-footer/app-footer';
import { Navbar } from './navbar/navbar';

declare var $: any;


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Components, AdminLayout, Admin, RouterLink,  AppFooter, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  providers: [{provide: "baseUrl", useValue: "https://localhost:7165", multi:true},]
})
export class App  implements  OnInit 
{
  ngOnInit(): void {    
    $.get("https://localhost:7165/api/users")
  }
  protected readonly title = signal('VantaClient');
}
