import { ChangeDetectionStrategy, Component, effect, signal, viewChild } from '@angular/core';
import { Hero } from 'app/domains/heroes/models/hero.model';
import { HeroList } from 'app/domains/heroes/components/hero-list/hero-list';
import { HeroDetail } from 'app/domains/heroes/components/hero-detail/hero-detail';
import { ActionsDropdown, DropdownAction } from 'app/shared/components/actions-dropdown/actions-dropdown';

@Component({
  selector: 'app-heroes-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HeroList, HeroDetail, ActionsDropdown],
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

  // Состояние: видимость dropdown компонента (для демонстрации effect с viewChild)
  readonly isDropdownVisible = signal<boolean>(true);

  // ViewChild для получения ссылки на ActionsDropdown компонент
  // Используем viewChild без required, так как компонент может отсутствовать в DOM
  // Это позволяет вызывать методы дочернего компонента (open(), close())
  readonly dropdown = viewChild(ActionsDropdown);

  // Effect для демонстрации реакции на изменения viewChild
  // Срабатывает когда компонент появляется/исчезает из DOM
  private readonly dropdownViewChildEffect = effect(() => {
    const dropdownRef = this.dropdown();
    if (dropdownRef) {
      console.log('✅ Dropdown компонент появился в DOM, ViewChild доступен');
    } else {
      console.log('❌ Dropdown компонент отсутствует в DOM, ViewChild = undefined');
    }
  });

  // Метод для открытия dropdown через ViewChild
  openDropdown(): void {
    const dropdownRef = this.dropdown();
    if (dropdownRef) {
      dropdownRef.open();
    } else {
      console.warn('⚠️ Dropdown компонент не найден! Убедитесь, что компонент отрендерен в DOM.');
    }
  }

  // Метод для переключения видимости dropdown компонента
  toggleDropdownVisibility(): void {
    this.isDropdownVisible.update(visible => !visible);
  }

  // Обработчик события от дочернего компонента
  onHeroSelected(hero: Hero): void {
    this.selectedHero.set(hero);
  }

  // Обработчик действий из dropdown
  onActionSelected(action: DropdownAction): void {
    switch (action) {
      case 'reset-selection':
        this.selectedHero.set(undefined);
        break;
      case 'clear-favorite':
        this.favoriteHeroName.set(null);
        break;
      case 'add': {
        const newHero: Hero = {
          id: 6,
          name: 'Киборг',
          power: 'Технологии',
          description: 'Получеловек-полумашина с кибернетическими улучшениями и встроенным оружием'
        }

        this.heroes.update((heroes: Hero[]) => ([...heroes, newHero]))
        break;
      }
      case 'export':
        // Placeholder для будущей функциональности
        console.log('Экспорт списка героев');
        break;
    }
  }
}
