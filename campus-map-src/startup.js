// Inlined before the viewer. Keep the loading UI usable even if its bundle
// never arrives, or the embedded browser cannot parse it.
(function () {
  var map = document.getElementById('map');
  var text = document.getElementById('loading-state');
  var hint = document.getElementById('loading-hint');
  var retry = document.getElementById('retry');
  var bar = document.getElementById('progress');
  var started = false, finished = false, retried = false, timer;
  var external = /MicroMessenger/i.test(navigator.userAgent)
    ? '也可以点右上角「…」，选择在浏览器中打开。'
    : '也可以先查看校园平面图。';

  function help(message) {
    hint.textContent = message;
    hint.hidden = false;
    retry.hidden = false;
  }

  function watching() {
    if (finished) return;
    clearTimeout(timer);
    hint.hidden = retry.hidden = true;
    timer = setTimeout(function () {
      help('加载时间较长，可继续等待或重试。' + external);
    }, 8000);
  }

  function stop() {
    clearTimeout(timer);
    finished = true;
    map.setAttribute('aria-busy','false');
  }

  function fail(message) {
    if (finished) return;
    stop();
    text.textContent = message;
    bar.hidden = true;
    help(external);
  }

  window.campusBoot = {
    begin: function () { started = true; watching(); },
    progress: watching,
    fail: fail,
    done: stop
  };
  retry.href = location.href;
  watching();

  function isViewer(script) {
    return script.tagName === 'SCRIPT' && script.hasAttribute('data-campus-viewer');
  }

  document.addEventListener('error', function (event) {
    var script = event.target;
    if (started || finished || !isViewer(script)) return;
    if (retried) {
      fail('三维程序下载失败，请检查网络。');
      return;
    }
    retried = true;
    text.textContent = '连接中断，正在重试…';
    var next = document.createElement('script');
    next.setAttribute('data-campus-viewer','');
    next.src = script.src + (script.src.indexOf('?') < 0 ? '?' : '&') + 'retry=1';
    document.head.appendChild(next);
  }, true);

  // A syntax error or an exception during module initialisation can still
  // produce a script load event without starting the viewer.
  document.addEventListener('load', function (event) {
    if (!started && isViewer(event.target)) {
      fail('当前浏览器未能启动三维程序。');
    }
  }, true);
})();
