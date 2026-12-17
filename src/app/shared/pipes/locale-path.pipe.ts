import { Pipe, PipeTransform } from '@angular/core';
import { Language } from '../../core/models/language';
import { localePath } from '../../core/routing/locale-path';

@Pipe({ name: 'localePath' })
export class LocalePathPipe implements PipeTransform {
  transform(path: string, language: Language): string {
    return localePath(path, language);
  }
}
