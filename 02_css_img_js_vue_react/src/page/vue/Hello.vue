<template>
  <VueHello />
  <!-- <C /> -->
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import VueHello from './vue-tsx/index.vue.tsx';
// import C from './c.vue';
// interface Person {
//   name: string;
//   age: number;
//   gender: string;
// }
const title = ref('我是vue组件');
// const person = ref<Person>({
//   name: 'ls',
//   age: 24,
//   gender: '男',
// });
</script>

<style lang="less" scoped></style>
