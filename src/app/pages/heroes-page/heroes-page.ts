import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { Hero } from 'app/domains/heroes/models/hero.model';
import { HeroList } from 'app/domains/heroes/components/hero-list/hero-list';
import {
  ActionsDropdown,
  DropdownAction,
} from 'app/shared/components/actions-dropdown/actions-dropdown';
import { HeroesService } from 'app/domains/heroes/services/heroes.service';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-heroes-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HeroList, ActionsDropdown, RouterOutlet],
  templateUrl: './heroes-page.html',
  styleUrl: './heroes-page.css',
})
export class HeroesPage {
  private readonly heroesService = inject(HeroesService);
  private readonly router = inject(Router);

  // Состояние: список героев (из сервиса)
  readonly heroes = this.heroesService.heroes;

  // Состояние: имя избранного героя (теперь в сервисе)
  readonly favoriteHeroName = this.heroesService.favoriteHeroName;

  // Состояние: видимость dropdown компонента
  readonly isDropdownVisible = signal<boolean>(true);

  readonly dropdown = viewChild(ActionsDropdown);

  private readonly dropdownViewChildEffect = effect(() => {
    const dropdownRef = this.dropdown();
    if (dropdownRef) {
      console.log('✅ Dropdown компонент появился в DOM, ViewChild доступен');
    } else {
      console.log('❌ Dropdown компонент отсутствует в DOM, ViewChild = undefined');
    }
  });

  openDropdown(): void {
    const dropdownRef = this.dropdown();
    if (dropdownRef) {
      dropdownRef.open();
    } else {
      console.warn('⚠️ Dropdown компонент не найден! Убедитесь, что компонент отрендерен в DOM.');
    }
  }

  toggleDropdownVisibility(): void {
    this.isDropdownVisible.update((visible) => !visible);
  }

  // Переходим на страницу деталей героя
  onHeroSelected(hero: Hero): void {
    this.router.navigate([hero.id]);
  }

  onActionSelected(action: DropdownAction): void {
    switch (action) {
      case 'reset-selection':
        this.router.navigate(['/']);
        break;
      case 'clear-favorite':
        this.heroesService.setFavoriteHeroName(null);
        break;
      case 'add': {
        const newHero: Hero = {
          id: Date.now(),
          name: 'Киборг',
          power: 'Технологии',
          description: 'Получеловек-полумашина с кибернетическими улучшениями и встроенным оружием',
        };
        this.heroesService.addHero(newHero);
        break;
      }
      case 'export':
        console.log('Экспорт списка героев');
        break;
    }
  }
}
