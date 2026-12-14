<template>
    <div class="level is-mobile is-flex-wrap-wrap mb-0">
        <p class="title is-6 mb-0 animate__animated animate__flash">
            {{ i18n(actions.destroy.button.message) }}
        </p>
        <div class="buttons is-right ml-auto is-gap-1">
            <a class="button"
                @click="$emit('cancel')">
                <span class="is-hidden-mobile">
                    {{ i18n('Cancel') }}
                </span>
                <span class="icon">
                    <fa :icon="faXmark"/>
                </span>
            </a>
            <a class="button is-dark"
                @click="$emit('confirm')">
                <span class="is-hidden-mobile">
                    {{ i18n(actions.destroy.button.label) }}
                </span>
                <span class="icon">
                    <fa :icon="faCheck"/>
                </span>
            </a>
        </div>
    </div>
</template>

<script>
import { FontAwesomeIcon as Fa } from '@fortawesome/vue-fontawesome';
import { faCheck, faXmark } from '@fortawesome/free-solid-svg-icons';

export default {
    name: 'Confirmation',

    components: { Fa },

    inject: ['i18n', 'state'],

    emits: ['cancel', 'confirm'],

    data: () => ({
        faCheck,
        faXmark,
    }),

    computed: {
        actions() {
            return this.state.data.actions;
        },
    },
};
</script>
