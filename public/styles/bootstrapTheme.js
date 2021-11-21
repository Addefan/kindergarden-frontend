import { makeTheme } from 'bootstrap-styled';
import theme from './theme';

export const customTheme = makeTheme({
  '$primary': theme.colors.blue,
});