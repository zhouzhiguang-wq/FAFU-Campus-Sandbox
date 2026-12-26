// Keep the printed QR stable. Both entry points share this support UI.
export function qrEntry(html){
  const url='https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/';
  function insert(anchor,v){
    if(html.split(anchor).length!==2)throw Error('Check entry anchor: '+anchor);
    html=html.replace(anchor,()=>v+anchor);
  }
  insert('</head>',`<link rel="canonical" href="${url}">
<meta name="description" content="从北门走进福建农林大学福州大学城校区，体验三维校园漫游、校园生活与飞行。">
<style>
#qr-help[hidden],#qr-recover[hidden],.qr-address[hidden]{display:none!important}
#qr-help{margin:-4px 0 12px;font-size:13px;line-height:1.6;color:#285944}
#qr-help button,#qr-recover button{display:inline-block;padding:7px 10px;border-radius:9px;border:1px solid #54836c;background:#eff9f2;color:#164a38;cursor:pointer;font-size:13px;min-height:36px;touch-action:manipulation}
.qr-address{display:block;box-sizing:border-box;margin:6px 0;width:100%;font-size:16px;padding:7px;border-radius:6px;color:#174632;background:#fff;border:1px solid #54836c;user-select:text;-webkit-user-select:text}
</style>
`);
  const copy='<button type="button">复制网址</button><input class="qr-address" aria-label="校园沙盘网址" readonly hidden value="'+url+'">';
  insert('<div class="mode-list">','<div id="qr-help" hidden>微信内打不开时，点右上角「…」选择在浏览器中打开。 '+copy+'</div>\n      ');
  insert('<a id="retry"','<div id="qr-recover" hidden>'+copy+'</div>\n        ');
  insert('var external =',`var qrHelp = document.getElementById('qr-help');
  var recovery = document.getElementById('qr-recover');
  function allowCopy(parent) {
    var button = parent.querySelector('button'), address = parent.querySelector('input');
    function manual() {
      address.hidden = false;
      button.textContent = '长按下方网址复制';
      address.focus();
      address.select();
      address.setSelectionRange(0,address.value.length);
    }
    button.addEventListener('click', function () {
      try {
        if (!navigator.clipboard || !navigator.clipboard.writeText) return manual();
        navigator.clipboard.writeText(address.value).then(function () {
          address.hidden = true;
          button.textContent = '已复制，可粘贴到浏览器';
        },manual);
      } catch(e) { manual(); }
    });
  }
  allowCopy(qrHelp);
  allowCopy(recovery);
  qrHelp.hidden = !/MicroMessenger/i.test(navigator.userAgent);
  `);
  insert('hint.textContent = message;', 'recovery.hidden = false;\n    ');
  insert('hint.hidden = retry.hidden = true;', 'recovery.hidden = true;\n    ');
  insert('text.textContent = label;', 'recovery.hidden = true;\n      ');
  insert("again();", "recovery.hidden = true;\n    ");
  return html.replace('已下载的部分会保留。\');',"已下载的部分会保留。' + external);")
    .replace('从北门出发，体验上课、自习和运动','与林同学结伴去图书馆，体验校园日程');
}