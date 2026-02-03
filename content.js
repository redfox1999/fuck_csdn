// 恢复copy事件
function restoreCopyEvent() {
  // 重写copy事件
  document.addEventListener('copy', function(e) {
    e.stopPropagation();
  }, true);
  
  // 重写cut事件
  document.addEventListener('cut', function(e) {
    e.stopPropagation();
  }, true);
  
  // 重写selectstart事件
  document.addEventListener('selectstart', function(e) {
    e.stopPropagation();
  }, true);
  
  // 重写mousedown事件
  document.addEventListener('mousedown', function(e) {
    e.stopPropagation();
  }, true);
  
  // 重写contextmenu事件
  document.addEventListener('contextmenu', function(e) {
    e.stopPropagation();
  }, true);
}

// 恢复文本选择功能
function restoreTextSelection() {
  // 只处理主要内容区域，减少DOM操作
  const contentAreas = document.querySelectorAll('.article-content, .blog-content, .markdown-body, pre, code');
  if (contentAreas.length > 0) {
    contentAreas.forEach(element => {
      element.style.userSelect = 'text';
      element.style.webkitUserSelect = 'text';
      element.style.mozUserSelect = 'text';
      element.style.msUserSelect = 'text';
    });
  } else {
    // 如果没有找到主要内容区域，再处理所有元素
    const elements = document.querySelectorAll('*');
    elements.forEach(element => {
      element.style.userSelect = 'text';
      element.style.webkitUserSelect = 'text';
      element.style.mozUserSelect = 'text';
      element.style.msUserSelect = 'text';
    });
  }
}

// 恢复右键菜单
function restoreContextMenu() {
  document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
    return true;
  }, true);
}

// 屏蔽CSDN登录弹窗
function blockLoginPopup() {
  // 阻止创建登录弹窗的函数
  window.showLoginPopup = function() {};
  window.showLoginDialog = function() {};
  window.showRegisterDialog = function() {};
  window.popupLogin = function() {};
  window.loginPopup = function() {};
}

// 移除已存在的登录弹窗
function removeLoginPopup() {
  // 合并选择器，减少DOM查询次数
  const popupSelectors = '.login-mark, .login-dialog, .register-dialog, .login-popup, #login-mark, #login-dialog, #register-dialog, #login-popup, .passport-login-container, .passport-login-tip-container, .csdn-login-box, .csdn-dialog, .mark-layer, .modal';
  const maskSelectors = '.mask, .overlay, .login-mask, #mask, #overlay';
  
  // 移除登录弹窗
  const popupElements = document.querySelectorAll(popupSelectors);
  popupElements.forEach(element => {
    // 检查元素是否为登录弹窗
    if (element.textContent.includes('登录') || element.textContent.includes('注册') || element.className.includes('login') || element.className.includes('register')) {
      element.remove();
    }
  });
  
  // 移除遮罩层
  const maskElements = document.querySelectorAll(maskSelectors);
  maskElements.forEach(element => {
    element.remove();
  });
}

// 初始化破解功能
function init() {
  restoreCopyEvent();
  restoreTextSelection();
  restoreContextMenu();
  blockLoginPopup();
  removeLoginPopup(); // 初始移除登录弹窗
  
  // 添加防抖函数
  function debounce(func, wait) {
    let timeout;
    return function() {
      clearTimeout(timeout);
      timeout = setTimeout(func, wait);
    };
  }
  
  // 合并所有DOM变化处理逻辑，避免多个MutationObserver
  const debouncedHandleDomChanges = debounce(function() {
    restoreTextSelection();
    removeLoginPopup();
  }, 200);
  
  // 监听DOM变化，确保动态加载的内容也能被破解和屏蔽弹窗
  const observer = new MutationObserver(function(mutations) {
    // 检查是否有新节点添加
    const hasAddedNodes = mutations.some(mutation => mutation.addedNodes.length > 0);
    if (hasAddedNodes) {
      debouncedHandleDomChanges();
    }
  });
  
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
}

// 页面加载完成后执行
window.addEventListener('load', init);

// 立即执行一次，处理页面已经加载的内容
init();