import { Pipe, PipeTransform } from '@angular/core';
import { Milliseconds, formatSessionTime } from '@app/domain/date-time';

@Pipe({
  name: 'sessionTime',
})
export class SessionTimePipe implements PipeTransform {
  transform(value: Milliseconds | null | undefined): string {
    return value == null ? '' : formatSessionTime(value);
  }
}
