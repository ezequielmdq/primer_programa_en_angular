import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideHttpClient, withFetch } from '@angular/common/http';

import { App } from './app';

@NgModule({
  declarations: [],
  imports: [
    BrowserModule,
    App
  ],
  providers: [
    provideHttpClient(withFetch())
],
  bootstrap: [App]
})
export class AppModule {}
