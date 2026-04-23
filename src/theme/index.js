import { personalTheme } from './personalTheme';
import { businessTheme } from './businessTheme';

export const themes = {
  personal: personalTheme,
  business: businessTheme,
};

/**
 * Returns the MUI theme for the given app mode.
 * Defaults to businessTheme if the mode is unrecognised.
 *
 * @param {'personal' | 'business'} appType
 * @returns {import('@mui/material').Theme}
 */
export const getAppTheme = (appType = 'business') => {
  return themes[appType] || businessTheme;
};
