export interface PluralForms {
  one: string;
  few: string;
  many: string;
}

const pluralRules = new Intl.PluralRules('ru-RU');

/** Возвращает число с существительным в нужной форме: `1 проект`, `2 проекта`, `5 проектов`. */
export function pluralize(count: number, forms: PluralForms): string {
  const rule = pluralRules.select(count);
  const form = rule === 'one' || rule === 'few' ? forms[rule] : forms.many;

  return `${count} ${form}`;
}
