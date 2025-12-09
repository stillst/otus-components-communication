import { ChangeDetectionStrategy, Component, effect, input, untracked } from '@angular/core';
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

  /** Настройки логов — info или debug */
  readonly logLevel = input<'info' | 'debug'>('debug');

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
  /**
   * Effect перезапускается только при изменении hero().
   * logLevel() читается через untracked(), чтобы НЕ триггерить эффект.
   */
  readonly heroChangedEffect = effect(() => {
    const hero = this.hero();

    // Читаем logLevel без подписки
    const level = untracked(() => this.logLevel());

    // Выбираем нужный метод логирования
    const log = level === 'debug' ? console.warn : console.log;

    if (!hero) {
      log('[Effect] Герой сброшен');
      return;
    }

    log(`[Effect] Выбран герой: ${hero.name}`);
    log(`[Effect] Сила героя: ${hero.power}`);
  });
}
