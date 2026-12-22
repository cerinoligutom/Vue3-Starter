import { flushPromises, mount } from '@vue/test-utils';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import initPlugins from '@/plugins';
import { BaseInput } from '@/shared/components/base';
import { RouteName } from '@/shared/constants/route-name';
import LoginForm from '../login-form.vue';

const { login, push } = vi.hoisted(() => ({ login: vi.fn(), push: vi.fn() }));

vi.mock('../../composables/use-auth', () => ({ useAuth: () => ({ login }) }));
vi.mock('vue-router', () => ({ useRouter: () => ({ push }) }));

function mountForm() {
  const wrapper = mount(LoginForm, { global: { plugins: [initPlugins] } });

  return {
    email: wrapper.get<HTMLInputElement>('input[type=text]'),
    password: wrapper.get<HTMLInputElement>('input[type=password]'),
    remember: wrapper.get<HTMLInputElement>('input[type=checkbox]'),
    button: wrapper.get<HTMLButtonElement>('button[type=submit]').element,
    errors: () => wrapper.findAllComponents(BaseInput).map((input) => input.props('error')),
    submit: async () => {
      await wrapper.get('form').trigger('submit');
      await flushPromises();
    },
  };
}

describe('LoginForm', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    localStorage.clear();
  });

  it('does not complain before the first submit', async () => {
    const form = mountForm();
    await form.email.setValue('not an email');
    await form.password.setValue('short');

    expect(form.errors()).toEqual([undefined, undefined]);
    expect(form.button.disabled).toBe(false);
  });

  it('rejects an empty form', async () => {
    const form = mountForm();
    await form.submit();

    expect(form.errors()).toEqual([expect.any(String), expect.any(String)]);
    expect(form.button.disabled).toBe(true);
    expect(login).not.toHaveBeenCalled();
  });

  it('rejects an invalid email and a short password', async () => {
    const form = mountForm();
    await form.email.setValue('not an email');
    await form.password.setValue('7 chars');
    await form.submit();

    expect(form.errors()).toEqual([expect.any(String), expect.any(String)]);
    expect(login).not.toHaveBeenCalled();
  });

  it('updates the errors while they are being fixed', async () => {
    const form = mountForm();
    await form.submit();

    await form.email.setValue('jane@example.com');
    expect(form.errors()).toEqual([undefined, expect.any(String)]);
    expect(form.button.disabled).toBe(true);

    await form.password.setValue('8 chars!');
    expect(form.errors()).toEqual([undefined, undefined]);
    expect(form.button.disabled).toBe(false);

    await form.email.setValue('jane@');
    expect(form.errors()).toEqual([expect.any(String), undefined]);
    expect(form.button.disabled).toBe(true);
  });

  it('logs in and opens the demo page', async () => {
    const form = mountForm();
    await form.email.setValue('jane@example.com');
    await form.password.setValue('8 chars!');
    await form.submit();

    expect(login).toHaveBeenCalledExactlyOnceWith('jane@example.com', '8 chars!');
    expect(push).toHaveBeenCalledExactlyOnceWith({ name: RouteName.DEMO });
  });

  it('can be submitted again when logging in fails', async () => {
    login.mockRejectedValueOnce(new Error('Wrong password'));

    const form = mountForm();
    await form.email.setValue('jane@example.com');
    await form.password.setValue('8 chars!');
    await form.submit();

    expect(push).not.toHaveBeenCalled();
    expect(form.button.disabled).toBe(false);
  });

  it('only remembers the email when asked to', async () => {
    const form = mountForm();
    await form.email.setValue('jane@example.com');
    await form.password.setValue('8 chars!');
    await form.submit();
    expect(mountForm().email.element.value).toBe('');

    await form.remember.setValue(true);
    await form.submit();
    expect(mountForm().email.element.value).toBe('jane@example.com');
    expect(mountForm().remember.element.checked).toBe(true);
  });
});
