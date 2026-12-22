import { flushPromises } from '@vue/test-utils';
import { beforeEach, describe, expect, it, vi } from 'vitest';

/** Loads the whole app on the given path, like opening it in a new tab. */
async function visit(path: string) {
  vi.resetModules();
  window.history.replaceState(null, '', path);
  document.body.innerHTML = '<div id="app"></div>';

  await import('@/main');
  const { default: router } = await import('@/router');
  await router.isReady();
  await flushPromises();
}

async function click(button?: HTMLButtonElement | null) {
  button?.click();
  await flushPromises();
}

const buttonNamed = (text: string) => [...document.querySelectorAll('button')].find((button) => button.textContent.trim() === text);
const themeButton = () => document.querySelector<HTMLButtonElement>('button:has(svg)');

const signIn = () => (document.cookie = 'email=jane@example.com');
const signOut = () => (document.cookie = 'email=; max-age=0');

describe('App', () => {
  beforeEach(() => {
    signOut();
    localStorage.clear();
  });

  describe('when signed out', () => {
    it.each(['/', '/demo'])('goes from %s to the login page', async (path) => {
      await visit(path);

      expect(window.location.pathname).toBe('/login');
      expect(document.querySelector('form')).not.toBeNull();
    });
  });

  describe('when signed in', () => {
    beforeEach(() => {
      signIn();
    });

    it.each(['/', '/login'])('goes from %s to the demo page', async (path) => {
      await visit(path);

      expect(window.location.pathname).toBe('/demo');
      expect(document.body.textContent).toContain('jane@example.com');
    });

    it('goes back to the login page after logging out', async () => {
      await visit('/demo');
      await click(buttonNamed('Logout'));
      await vi.waitFor(() => expect(window.location.pathname).toBe('/login'));

      await visit('/demo');
      expect(window.location.pathname).toBe('/login');
    });
  });

  it('restores the language', async () => {
    await visit('/login');
    expect(document.body.textContent).toContain('Remember me');

    await click(buttonNamed('Filipino'));
    expect(document.body.textContent).toContain('Tandaan ako');

    await visit('/login');
    expect(document.body.textContent).toContain('Tandaan ako');
  });

  it('restores the theme', async () => {
    const html = document.documentElement;

    await visit('/login');
    expect(html.className).toBe('light-theme');

    await click(themeButton());
    expect(html.className).toBe('dark-theme');

    html.className = '';
    await visit('/login');
    expect(html.className).toBe('dark-theme');
  });
});
