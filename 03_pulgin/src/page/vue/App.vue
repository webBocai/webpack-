<template>
  <h1>{{ title }}</h1>
  <div>{{ context }}</div>
</template>
<script>
export default {
  data() {
    return {
      title: 'vue',
      context: 'vue',
    };
  },
  created() {
    console.log('created');
    fetch('/api/user', {
      method: 'post',
    }).then((res) => console.log(res));
  },
};
</script>
<style lang="less" scoped>
h1 {
  color: #f109bb;
  font-size: 20px;
}
div {
  color: #09f189;
  font-size: 50px;
}
</style>
