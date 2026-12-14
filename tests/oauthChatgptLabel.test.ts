import { describe, expect, test } from 'bun:test';
import en from '../src/i18n/locales/en.json';
import ru from '../src/i18n/locales/ru.json';
import zhCN from '../src/i18n/locales/zh-CN.json';
import zhTW from '../src/i18n/locales/zh-TW.json';

// The Codex OAuth card is the ChatGPT account sign-in. Name ChatGPT so users can find it.
describe('Codex OAuth card names ChatGPT', () => {
  const locales = { en, ru, 'zh-CN': zhCN, 'zh-TW': zhTW };

  for (const [name, locale] of Object.entries(locales)) {
    test(name, () => {
      const login = locale.auth_login;
      expect(login.codex_oauth_title).toContain('ChatGPT');
      expect(login.codex_oauth_button).toContain('ChatGPT');
      expect(login.codex_oauth_hint).toContain('ChatGPT');
    });
  }
});
