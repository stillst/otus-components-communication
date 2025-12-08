import { Component } from '@angular/core';
import { HeroesPage } from './pages/heroes-page/heroes-page';

@Component({
  selector: 'app-root',
  imports: [HeroesPage],
  template: `<app-heroes-page />`
})
export class App {}
