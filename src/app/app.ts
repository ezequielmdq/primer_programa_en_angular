import { Component } from '@angular/core';
import { Home } from "./vistas/home/home";


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Home],
  template: '<home></home>',
  styleUrls: []
})
export class App {}
