import { ChangeDetectionStrategy, Component, output, signal } from '@angular/core';

export type DropdownAction = 'add' | 'export' | 'reset-selection' | 'clear-favorite';

@Component({
  selector: 'app-actions-dropdown',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './actions-dropdown.html',
  styleUrl: './actions-dropdown.css'
})
export class ActionsDropdown {
  // Внутреннее состояние видимости dropdown
  readonly isOpen = signal<boolean>(false);

  // Output для уведомления родителя о выбранном действии
  readonly actionSelected = output<DropdownAction>();

  // Метод для открытия dropdown (вызывается из родителя через ViewChild)
  open(): void {
    this.isOpen.set(true);
  }

  // Метод для закрытия dropdown (вызывается из родителя через ViewChild)
  close(): void {
    this.isOpen.set(false);
  }

  // Обработчик выбора действия
  handleAction(action: DropdownAction): void {
    this.actionSelected.emit(action);
    this.close();
  }
}
