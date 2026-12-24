<script setup>
import { computed } from 'vue';
import { RouterLink } from 'vue-router';

const props = defineProps({
    href: {
        type: String,
        required: true,
    },
});

// Internal links go through the router so they don't reload the whole app
const isInternal = computed(() => props.href.startsWith('/'));
</script>

<template>
    <component :is="isInternal ? RouterLink : 'a'" v-bind="isInternal ? { to: href } : { href }" class="hover:decoration-pale-blue underline decoration-transparent decoration-2 underline-offset-2 dark:text-white">
        <slot />
    </component>
</template>
