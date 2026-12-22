import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import BaseInput from '../base-input.vue';

describe('BaseInput', () => {
  it('links the label to the input', () => {
    const wrapper = mount(BaseInput, { props: { label: 'Email', modelValue: '' } });

    expect(wrapper.get('label').element.control).toBe(wrapper.get('input').element);
  });

  it('keeps the link when given its own id', () => {
    const wrapper = mount(BaseInput, { props: { label: 'Email', modelValue: '', id: 'email' } });

    expect(wrapper.get('input').element.id).toBe('email');
    expect(wrapper.get('label').element.control).toBe(wrapper.get('input').element);
  });

  it('passes other attributes to the input', () => {
    const wrapper = mount(BaseInput, { props: { label: 'Email', modelValue: '' }, attrs: { type: 'email' } });

    expect(wrapper.get('input').element.type).toBe('email');
    expect(wrapper.attributes('type')).toBeUndefined();
  });

  it('works with v-model', async () => {
    const wrapper = mount(BaseInput, { props: { label: 'Email', modelValue: 'old' } });
    expect(wrapper.get('input').element.value).toBe('old');

    await wrapper.get('input').setValue('new');
    expect(wrapper.emitted('update:modelValue')).toEqual([['new']]);
  });

  it('shows the error', async () => {
    const wrapper = mount(BaseInput, { props: { label: 'Email', modelValue: '' } });
    expect(wrapper.get('input').classes()).not.toContain('has-error');

    await wrapper.setProps({ error: 'Not a valid email' });
    expect(wrapper.text()).toContain('Not a valid email');
    expect(wrapper.get('input').classes()).toContain('has-error');
  });
});
