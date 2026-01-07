import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Hero } from 'app/domains/heroes/models/hero.model';
import { HeroList } from 'app/domains/heroes/components/hero-list/hero-list';
import { HeroDetail } from 'app/domains/heroes/components/hero-detail/hero-detail';

@Component({
  selector: 'app-heroes-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HeroList, HeroDetail],
  templateUrl: './heroes-page.html',
  styleUrl: './heroes-page.css'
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

  // Состояние: имя избранного героя
  readonly favoriteHeroName = signal<string | null>(null);

  // Обработчик события от дочернего компонента
  onHeroSelected(hero: Hero): void {
    this.selectedHero.set(hero);
  }

  // Переключение статуса избранного
  onToggleFavorite(name: string): void {
    if (this.favoriteHeroName() === name) {
      this.favoriteHeroName.set(null);
    } else {
      this.favoriteHeroName.set(name);
    }
  }
}
