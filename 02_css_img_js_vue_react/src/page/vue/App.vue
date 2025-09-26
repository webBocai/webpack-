<template>
  <h1>{{ title }}</h1>
  <div>{{ context }}</div>
  <Hello />
</template>
<script>
import Hello from './Hello.vue';
export default {
  components: { Hello },
  data() {
    return {
      title: 'vue',
      context: 'vue',
    };
  },
};
</script>
<style lang="less" scoped>
h1 {
  color: #09f185;
  font-size: 40px;
}
div {
  color: #f10962;
  font-size: 20px;
}
</style>
