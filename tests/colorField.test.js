import { expect, it } from 'vitest';
import { createApp, h, nextTick, reactive } from 'vue';
import CoreForm from '../src/renderless/CoreForm.vue';
import InputField from '../src/bulma/fields/InputField.vue';

it('renders a native color picker and updates the field value', async () => {
    const field = reactive({
        name: 'theme_colors.primary',
        value: '#123456',
        meta: { type: 'input', content: 'color' },
    });

    expect(CoreForm.methods.fieldType(field)).toBe('input-field');

    const element = document.createElement('div');
    const app = createApp({
        render: () => h(InputField, {
            field,
            errors: { has: () => false, clear: () => {} },
            i18n: key => key,
        }),
    });

    app.mount(element);
    const input = element.querySelector('input[type="color"]');
    expect(input.value).toBe('#123456');

    input.value = '#abcdef';
    input.dispatchEvent(new Event('input'));
    await nextTick();
    expect(field.value).toBe('#abcdef');
    app.unmount();
});
