// Public demo credentials published on https://www.saucedemo.com login page.
export const PASSWORD = 'secret_sauce';

export const users = {
  standard: 'standard_user',
  lockedOut: 'locked_out_user',
  problem: 'problem_user',
} as const;

export const STORAGE_STATE = 'playwright/.auth/standard_user.json';
