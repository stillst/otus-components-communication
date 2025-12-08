import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeroesPage } from './pages/heroes-page/heroes-page';

@Component({
  selector: 'app-root',
  imports: [HeroesPage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<app-heroes-page />`
})
export class App {}
