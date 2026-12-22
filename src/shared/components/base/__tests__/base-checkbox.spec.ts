import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import BaseCheckbox from '../base-checkbox.vue';

describe('BaseCheckbox', () => {
  it('links the label to the checkbox', () => {
    const wrapper = mount(BaseCheckbox, { props: { label: 'Remember me', modelValue: false } });

    expect(wrapper.get('label').element.control).toBe(wrapper.get('input').element);
  });

  it('works with v-model', async () => {
    const wrapper = mount(BaseCheckbox, { props: { label: 'Remember me', modelValue: false } });
    expect(wrapper.get('input').element.checked).toBe(false);

    await wrapper.get('input').setValue(true);
    expect(wrapper.emitted('update:modelValue')).toEqual([[true]]);
  });
});
