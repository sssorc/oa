<template>
    <div>
        <svg class="block animate-[spin_0.4s_linear_infinite]" xmlns="http://www.w3.org/2000/svg" :width="size" :height="size" preserveAspectRatio="xMidYMid" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" stroke-dasharray="94.24777960769379 33.41592653589793" stroke-width="5" transform="rotate(264 50 50)" />
        </svg>
    </div>
</template>
<script>
export default {
    props: {
        size: {
            type: Number,
            default: 32,
        },
    },
};
</script>
