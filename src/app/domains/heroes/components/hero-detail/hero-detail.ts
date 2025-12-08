import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Hero } from 'app/domains/heroes/models/hero.model';

@Component({
  selector: 'app-hero-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="hero-detail">
      <h2>Детали героя</h2>
      @if (hero(); as selectedHero) {
        <div class="hero-card">
          <h3>{{ selectedHero.name }}</h3>
          <p><strong>Сила:</strong> {{ selectedHero.power }}</p>
          <p><strong>Описание:</strong> {{ selectedHero.description }}</p>
        </div>
      } @else {
        <p class="placeholder">Выберите героя из списка</p>
      }
    </div>
  `,
  styles: `
    .hero-detail {
      padding: 1rem;
    }

    h2 {
      margin: 0 0 1rem;
      font-size: 1.25rem;
    }

    .hero-card {
      padding: 1rem;
      border: 1px solid #ccc;
      border-radius: 4px;
      background: #fafafa;
    }

    .hero-card h3 {
      margin: 0 0 0.5rem;
      color: #333;
    }

    .hero-card p {
      margin: 0.25rem 0;
    }

    .placeholder {
      color: #666;
      font-style: italic;
    }
  `
})
export class HeroDetail {
  // Signal Input - получаем выбранного героя от родителя (может быть undefined)
  readonly hero = input<Hero | undefined>();
}
