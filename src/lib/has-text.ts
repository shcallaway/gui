/** True for a string that is neither nullish nor empty (the cases an optional text prop treats as "absent"). */
export const hasText = (value: string | null | undefined): value is string =>
  value !== undefined && value !== null && value !== "";
