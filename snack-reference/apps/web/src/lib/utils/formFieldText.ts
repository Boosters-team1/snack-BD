/** react-hook-form `watch()` can be `undefined` on the first render before `defaultValues` apply. */
export function formFieldText(value: string | undefined): string {
  return value?.trim() ?? '';
}
