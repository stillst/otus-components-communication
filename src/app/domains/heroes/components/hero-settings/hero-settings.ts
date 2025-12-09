import { ChangeDetectionStrategy, Component, model } from '@angular/core';

@Component({
  selector: 'app-settings',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero-settings.html',
  styleUrl: './hero-settings.css'
})
export class HeroSettingsComponent {
  readonly logLevel = model<'info' | 'debug'>('debug');
}
