import { Component, computed, inject } from '@angular/core';
import { MatPseudoCheckbox } from '@angular/material/core';
import { MatIcon } from '@angular/material/icon';
import { MatListItem } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltip } from '@angular/material/tooltip';
import { AppStore, Theme } from '@app/providers/state';
import { deepEquals } from '@app/utils/assert';

type ThemeOption = { theme: Theme; label: string; icon: string };

@Component({
  selector: 'button-theme-switcher',
  templateUrl: './button-theme-switcher.html',
  styleUrl: './button-theme-switcher.scss',
  imports: [MatTooltip, MatIcon, MatListItem, MatMenuModule, MatPseudoCheckbox],
})
export class ButtonThemeSwitcherComponent {
  private store = inject(AppStore);
  private options: ThemeOption[] = [
    { theme: { mode: 'manual', variant: 'light' }, label: 'Light', icon: 'light_mode' },
    { theme: { mode: 'manual', variant: 'dark' }, label: 'Dark', icon: 'dark_mode' },
    {
      theme: { mode: 'auto', variant: 'light' },
      label: 'System',
      icon: 'brightness_medium',
    },
  ];
  private currentOption = computed(() => {
    const theme = this.store.theme();
    return this.options.find((option) =>
      theme?.mode === 'manual' ? deepEquals(option.theme, theme) : option.theme.mode === 'auto',
    );
  });
  private systemVariant = computed(() => (this.store.theme()?.variant === 'dark' ? 'dark' : 'light'));
  private menuOptions = computed(() => {
    const current = this.currentOption();
    return this.options.map((option) => ({
      ...option,
      selected: option === current,
      hint: option.theme.mode === 'auto' ? `${this.systemVariant()} now` : undefined,
    }));
  });
  private currentThemeTooltip = computed(() => {
    const current = this.currentOption();
    if (!current) return 'Theme';
    return current.theme.mode === 'auto'
      ? `Theme: ${current.label} (${this.systemVariant()} now)`
      : `Theme: ${current.label}`;
  });
}
