const { exec } = require('node:child_process');
class RunPlugin {
  constructor(config) {
    this.version = config.version;
  }
  apply(compiler) {
    compiler.hooks.run.tapAsync('run', (data, callback) => {
      exec('node -v', { encoding: 'utf-8' }, (error, data) => {
        if (error) throw Error(error);
        // 系统node 版本号
        console.log('data', data);

        const nodeVesions = data.replace('v', '').replace('\r\n', '').split('.');
        // 用户传入的版本号
        const nodeVesions1 = this.version.split('.');

        for (let i = 0; i < nodeVesions1.length; i++) {
          const version = nodeVesions[i];
          const version1 = nodeVesions1[i];
          if (version > version1) return;
          if (version < version1) {
            const err = new Error(`Node.js 版本不满足要求。需要: ${this.version}, 当前: ${data}`);
            callback(err);
            return;
          }
        }
        callback();
      });
    });
  }
}
module.exports = RunPlugin;
