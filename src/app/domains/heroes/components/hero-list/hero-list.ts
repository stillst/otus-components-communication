import {
  ChangeDetectionStrategy,
  Component,
  effect,
  ElementRef,
  input,
  output,
  Signal,
  viewChildren
} from '@angular/core';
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

  // ViewChildren для получения элементов героев
  readonly heroesElements: Signal<readonly ElementRef<HTMLLIElement>[]> = viewChildren<ElementRef>("hero");

  // Реагируем на изменения отображаемого списка героев
  private readonly heroesElementsEffect = effect((): void => {
    console.log("heroesElements", this.heroesElements().map(el => el.nativeElement));
  })

  selectHero(hero: Hero): void {
    this.heroSelected.emit(hero);
  }
}
