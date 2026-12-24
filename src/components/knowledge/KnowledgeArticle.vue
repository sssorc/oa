<script setup>
import BackButton from '@/components/ui/BackButton.vue';

const props = defineProps({
    backButton: {
        type: Boolean,
        default: true,
    },
});
</script>
<template>
    <article class="mx-auto w-full max-w-4xl px-5 py-12">
        <div class="prose">
            <slot></slot>
        </div>
        <BackButton v-if="backButton" to="/knowledge" class="mt-10">Back to knowledge base</BackButton>
    </article>
</template>
