import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Hero } from 'app/domains/heroes/models/hero.model';

@Component({
  selector: 'app-hero-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero-list.html',
  styleUrl: './hero-list.css'
})
export class HeroList {
  // Signal Input - получаем список героев от родителя
  readonly heroes = input.required<Hero[]>();

  // Signal Output - уведомляем родителя о выборе героя
  readonly heroSelected = output<Hero>();

  selectHero(hero: Hero): void {
    this.heroSelected.emit(hero);
  }
}
