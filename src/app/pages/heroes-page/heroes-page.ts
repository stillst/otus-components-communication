import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Hero } from '../../domains/heroes/models/hero.model';
import { HeroList } from '../../domains/heroes/components/hero-list/hero-list';
import { HeroDetail } from '../../domains/heroes/components/hero-detail/hero-detail';

@Component({
  selector: 'app-heroes-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HeroList, HeroDetail],
  template: `
    <div class="heroes-page">
      <h1>Выбор героя</h1>
      <p class="subtitle">Демонстрация signal inputs и outputs</p>

      <div class="content">
        <!-- Передаём список героев через input -->
        <!-- Получаем событие выбора через output -->
        <app-hero-list
          [heroes]="heroes()"
          (heroSelected)="onHeroSelected($event)"
        />

        <!-- Передаём выбранного героя через input -->
        <app-hero-detail [hero]="selectedHero()" />
      </div>
    </div>
  `,
  styles: `
    .heroes-page {
      max-width: 800px;
      margin: 0 auto;
      padding: 2rem;
    }

    h1 {
      margin: 0;
      font-size: 1.75rem;
      color: #333;
    }

    .subtitle {
      margin: 0.5rem 0 1.5rem;
      color: #666;
    }

    .content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    @media (max-width: 600px) {
      .content {
        grid-template-columns: 1fr;
      }
    }
  `
})
export class HeroesPage {
  // Состояние: список героев (mock данные)
  readonly heroes = signal<Hero[]>([
    { id: 1, name: 'Супермен', power: 'Суперсила', description: 'Криптонианин с невероятной силой и способностью летать' },
    { id: 2, name: 'Бэтмен', power: 'Интеллект', description: 'Гениальный детектив и мастер боевых искусств' },
    { id: 3, name: 'Чудо-женщина', power: 'Сила амазонки', description: 'Воительница амазонок с божественными способностями' },
    { id: 4, name: 'Флэш', power: 'Суперскорость', description: 'Самый быстрый человек на Земле' },
    { id: 5, name: 'Аквамен', power: 'Сила моря', description: 'Король Атлантиды, повелитель океанов' },
  ]);

  // Состояние: выбранный герой
  readonly selectedHero = signal<Hero | undefined>(undefined);

  // Обработчик события от дочернего компонента
  onHeroSelected(hero: Hero): void {
    this.selectedHero.set(hero);
  }
}
