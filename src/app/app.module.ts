import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { UsersDashboardComponent } from './shared/components/users-dashboard/users-dashboard.component';
import { HomeDashboardComponent } from './shared/components/home-dashboard/home-dashboard.component';
import { FairsDashboardComponent } from './shared/components/fairs-dashboard/fairs-dashboard.component';
import { ProductsDashboardComponent } from './shared/components/products-dashboard/products-dashboard.component';
import { UserCardComponent } from './shared/components/users-dashboard/user-card/user-card.component';
import { UserFormComponent } from './shared/components/users-dashboard/user-form/user-form.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MaterialModule } from './shared/material/material.module';
import { PageNotFoundComponent } from './shared/components/page-not-found/page-not-found.component';
import { RouterLinkWithHref, RouterOutlet, RouterLinkActive, RouterLink } from "@angular/router";
import { AppRoutingModule } from './app-routing/app-routing.module';
import { MatCardModule } from "@angular/material/card";
import { MatButtonModule } from "@angular/material/button";
import { FormsModule } from '@angular/forms';
import { GetConfirmComponent } from './shared/components/get-confirm/get-confirm.component';
import { FairCardComponent } from './shared/components/fairs-dashboard/fair-card/fair-card.component';
import { MatDividerModule } from "@angular/material/divider";

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    UsersDashboardComponent,
    HomeDashboardComponent,
    FairsDashboardComponent,
    ProductsDashboardComponent,
    UserCardComponent,
    UserFormComponent,
    PageNotFoundComponent,
    GetConfirmComponent,
    FairCardComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MaterialModule,
    RouterLinkWithHref,
    AppRoutingModule,
    RouterOutlet,
    RouterLinkActive,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    FormsModule,
    MatDividerModule
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
