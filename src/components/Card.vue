<template>
    <div :class="`${bg} rounded-xl shadow-md relative`">
        <slot></slot>
    </div>
</template>

<script setup>
 import { defineProps } from 'vue';
 defineProps({
    bg:{
        type: String,
        default: "bg-white"
    }
 });
</script>

<style lang="scss" scoped>

</style>
