// class MyFirstPlugin {
//   // apply 方法是插件的入口
//   // Webpack 会在初始化时调用这个方法，并注入 compiler 对象
//   apply(compiler) {
//     // 你的所有插件逻辑都将写在这里
//     console.log('🎉 MyFirstPlugin 被加载了！');
//   }
// }
const MyFirstPlugin = {
  apply(compiler) {
    // 你的所有插件逻辑都将写在这里
    console.log('🎉 MyFirstPlugin 被加载了！');
  },
};

// 导出这个类
module.exports = MyFirstPlugin;
