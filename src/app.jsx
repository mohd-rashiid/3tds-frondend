/* eslint-disable perfectionist/sort-imports */
import 'src/global.css';

import Router from 'src/routes/sections';

import { useScrollToTop } from 'src/hooks/use-scroll-to-top';
import { StyledProgressBar } from './components/progress-bar';
import { SnackbarProvider } from './components/snackbar';
import { MotionLazy } from './components/animate/motion-lazy';
import { SettingsProvider } from './components/settings';
import { CurrencyProvider } from './providers/CurrencyProvider';
import { LocalizationProvider } from './locales';
import ThemeProvider from './theme';

export default function App() {
  useScrollToTop();

  return (
    <LocalizationProvider>
      <CurrencyProvider>
        <SettingsProvider
          defaultSettings={{
            themeMode: 'light', // 'light' | 'dark'
            themeDirection: 'ltr', //  'rtl' | 'ltr'
            themeContrast: 'default', // 'default' | 'bold'
            themeLayout: 'vertical', // 'vertical' | 'horizontal' | 'mini'
            themeColorPresets: 'default', // 'default' | 'cyan' | 'purple' | 'blue' | 'orange' | 'red'
            themeStretch: false,
          }}
        >

          <ThemeProvider>
            <MotionLazy>
              <SnackbarProvider>
                <StyledProgressBar />
                <Router />
              </SnackbarProvider>
            </MotionLazy>
          </ThemeProvider>
        </SettingsProvider>
      </CurrencyProvider>
    </LocalizationProvider>
  );
}
