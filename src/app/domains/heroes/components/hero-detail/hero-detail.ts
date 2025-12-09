import { ChangeDetectionStrategy, Component, effect, input } from '@angular/core';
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
   * (может быть undefined)
   */
  readonly hero = input.required<Hero | undefined>();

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
