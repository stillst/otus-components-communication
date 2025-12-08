import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Hero } from 'app/domains/heroes/models/hero.model';

@Component({
  selector: 'app-hero-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="hero-list">
      <h2>Список героев</h2>
      <ul>
        @for (hero of heroes(); track hero.id) {
          <li>
            <button (click)="selectHero(hero)">
              {{ hero.name }}
            </button>
          </li>
        }
      </ul>
    </div>
  `,
  styles: `
    .hero-list {
      padding: 1rem;
    }

    h2 {
      margin: 0 0 1rem;
      font-size: 1.25rem;
    }

    ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    li {
      margin-bottom: 0.5rem;
    }

    button {
      width: 100%;
      padding: 0.75rem 1rem;
      border: 1px solid #ccc;
      background: #fff;
      cursor: pointer;
      text-align: left;
      font-size: 1rem;
      border-radius: 4px;
      transition: background-color 0.2s;
    }

    button:hover {
      background: #f0f0f0;
    }
  `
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
