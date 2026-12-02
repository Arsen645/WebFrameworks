import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'titles',
  standalone: true
})
export class TitlesPipe implements PipeTransform {
  transform(titles: number | null | undefined): string {
    if (titles == null || isNaN(titles)) {
      return '?';
    }
    return titles === 1 ? '1 title' : `${titles} titles`;
  }
}