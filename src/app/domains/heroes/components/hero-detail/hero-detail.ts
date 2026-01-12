import { ChangeDetectionStrategy, Component, computed, effect, input, model } from '@angular/core';
import { Hero } from 'app/domains/heroes/models/hero.model';

@Component({
  selector: 'app-hero-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero-detail.html',
  styleUrl: './hero-detail.css'
})
export class HeroDetail {
  /*
   * Signal Input - получаем выбранного героя от родителя
   */
  readonly hero = input.required<Hero | undefined>();

  /*
   * Model Input - избранный герой
   */
  readonly favoriteHeroName = model.required<string | null>();

  /*
   * Computed Signal - трансформация данных
   */
  readonly heroNameUpper = computed(() => this.hero()?.name.toUpperCase() ?? '');

  /*
   * Computed Signal - избранный герой?
   */
  readonly isFavorite = computed(() => this.hero()?.name === this.favoriteHeroName())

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
    const name = this.hero()?.name || null;

    if (this.favoriteHeroName() === name) {
      this.favoriteHeroName.set(null);
    } else {
      this.favoriteHeroName.set(name);
    }
  }

  /*
   * Effect - реактивный side-effect
   *
   * effect() автоматически отслеживает все сигналы, которые читаются внутри него.
   * Когда hero() изменяется, этот эффект автоматически перезапускается.
   *
   * Типичные use-cases для effect():
   * - Логирование/отладка
   * - Синхронизация с localStorage/sessionStorage
   * - Интеграция с внешними библиотеками (charts, maps)
   * - Аналитика и трекинг
   * - Установка значений в форму
   *
   * ⚠️ НЕ используйте effect() для:
   * - Изменения других сигналов (используйте computed())
   */
  readonly heroChangedEffect = effect(() => {
    const currentHero = this.hero();
    if (currentHero) {
      console.log(`[Effect] Выбран герой: ${currentHero.name}`);
      console.log(`[Effect] Его сила: ${currentHero.power}`);
    } else {
      console.log('[Effect] Герой не выбран');
    }
  });
}
