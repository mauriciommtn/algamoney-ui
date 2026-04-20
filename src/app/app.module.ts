import { BrowserModule } from '@angular/platform-browser';
import { NgModule, Component } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { TooltipModule } from 'primeng/tooltip';
import { PostingsSearchComponent } from './postings-search/postings-search.component';
import { NavbarComponent } from './navbar/navbar.component';
import { PersonSearchComponent } from './person-search/person-search.component';
import { ColorFieldDirective } from './color-field.directive';


@NgModule({
  declarations: [
    AppComponent,
    PostingsSearchComponent,
    NavbarComponent,
    PersonSearchComponent,
    ColorFieldDirective

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    InputTextModule,
    ButtonModule,
    TableModule,
    TooltipModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
