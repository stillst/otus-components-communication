import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { Hero } from 'app/domains/heroes/models/hero.model';

@Component({
  selector: 'app-hero-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  templateUrl: './hero-detail.html',
  styleUrl: './hero-detail.css'
})
export class HeroDetail {
  /*
   * Signal Input - получаем выбранного героя от родителя
   */
  readonly hero = input.required<Hero | undefined>();

  /*
   * Второй Signal Input - для демонстрации зависимости от нескольких сигналов
   */
  readonly isFavorite = input(false);

  /*
   * Signal Output - для переключения статуса избранного
   */
  readonly toggleFavorite = output<string>();

  /*
   * Computed Signal - трансформация данных
   */
  readonly heroNameUpper = computed(() => this.hero()?.name.toUpperCase() ?? '');

  /*
   * Computed Signal - зависимость от нескольких input сигналов
   */
  readonly heroTitle = computed(() => {
    const name = this.heroNameUpper();
    const favorite = this.isFavorite();
    return favorite ? `⭐ ${name}` : name;
  });

  /*
   * Computed Signal - производная логика
   */
  readonly heroStatus = computed(() => {
    const powerLength = this.hero()?.power.length ?? 0;
    return powerLength > 10 ? 'Сильный герой' : 'Обычный герой';
  });

  onToggleFavorite(): void {
    const name = this.hero()?.name;
    if (name) {
      this.toggleFavorite.emit(name);
    }
  }
}
