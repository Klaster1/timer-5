import { Directive, ElementRef, forwardRef, inject } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

const utcDateToLocalDate = (date: Date): Date => {
  const utcDate = new Date(date);
  return new Date(utcDate.getTime() - utcDate.getTimezoneOffset() * 60000);
};

const toDateTimeLocalValue = (date: Date): string => {
  return date.toISOString().replace('Z', '');
};

@Directive({
  selector: 'input[type="datetime-local"]',
  host: {
    '(input)': 'this._handleInput($event)',
    '(blur)': 'onTouched()',
  },
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DatetimeLocalDirective),
      multi: true,
    },
  ],
})
export class DatetimeLocalDirective implements ControlValueAccessor {
  private _elementRef = inject<ElementRef<HTMLInputElement>>(ElementRef);

  writeValue(value: unknown): void {
    const normalizedValue = value instanceof Date ? toDateTimeLocalValue(utcDateToLocalDate(value)) : null;
    this._elementRef.nativeElement.value = normalizedValue ?? '';
  }

  private _handleInput(event: Event): void {
    if (!(event.target instanceof HTMLInputElement)) return;
    // A date under the field's `min` stays in the field, marked invalid, and doesn't reach the model
    if (event.target.validity.rangeUnderflow) return;
    const value = event.target.value;
    this.onChange(value.length ? new Date(value) : null);
  }

  private onChange = (_: any) => {};

  private onTouched = () => {};

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  registerOnChange(fn: (_: any) => {}): void {
    this.onChange = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this._elementRef.nativeElement.disabled = isDisabled;
  }
}
