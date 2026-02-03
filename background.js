// 后台脚本
console.log('CSDN复制破解插件已加载');

// 监听插件安装事件
chrome.runtime.onInstalled.addListener(function(details) {
  console.log('插件安装成功:', details.reason);
});

// 监听插件启动事件
chrome.runtime.onStartup.addListener(function() {
  console.log('插件启动成功');
});