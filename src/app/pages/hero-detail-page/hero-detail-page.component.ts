import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { HeroesService } from 'app/domains/heroes/services/heroes.service';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero-detail-page.component.html',
  styleUrl: './hero-detail-page.component.css',
})
export class HeroDetailPage {
  private readonly heroesService = inject(HeroesService);

  /**
   * Входной параметр 'id', привязанный к параметру маршрута :id
   */
  readonly id = input.required<string>();

  /**
   * Вычисляемый герой на основе входного параметра 'id'
   */
  readonly hero = computed(() => {
    const heroId = Number(this.id());
    return this.heroesService.getHeroById(heroId);
  });

  /*
   * Избранный герой (теперь из сервиса)
   */
  readonly favoriteHeroName = this.heroesService.favoriteHeroName;

  /*
   * Computed Signal - трансформация данных
   */
  readonly heroNameUpper = computed(() => this.hero()?.name.toUpperCase() ?? '');

  /*
   * Computed Signal - избранный герой?
   */
  readonly isFavorite = computed(() => this.hero()?.name === this.favoriteHeroName());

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

  readonly heroChangedEffect = effect(() => {
    const currentHero = this.hero();
    if (currentHero) {
      console.log(`[Effect] Выбран герой: ${currentHero.name}`);
      console.log(`[Effect] Его сила: ${currentHero.power}`);
    } else {
      console.log('[Effect] Герой не выбран');
    }
  });

  onToggleFavorite(): void {
    const name = this.hero()?.name || null;

    if (this.favoriteHeroName() === name) {
      this.heroesService.setFavoriteHeroName(null);
    } else {
      this.heroesService.setFavoriteHeroName(name);
    }
  }
}
