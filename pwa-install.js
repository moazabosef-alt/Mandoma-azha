(() => {
  const header = document.getElementById('top');
  const login = document.getElementById('login');
  if (!header) return;

  let deferredPrompt = null;
  const standalone = () =>
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

  function makeButton(parent, id, text, style) {
    if (!parent) return null;
    const button = document.createElement('button');
    button.type = 'button';
    button.id = id;
    button.textContent = text;
    button.title = 'تثبيت منظومة أزهى كتطبيق على الجهاز';
    button.style.cssText = style;
    parent.appendChild(button);
    return button;
  }

  const headerButton = makeButton(
    header, 'installAzhaApp', '⬇️ تثبيت التطبيق',
    'white-space:nowrap;font-weight:700;border:1px solid #ffffff55;background:#ffffff20;color:#fff;padding:7px 10px;border-radius:10px;min-height:40px'
  );
  const loginButton = makeButton(
    login, 'installAzhaLogin', '⬇️ تثبيت المنظومة كتطبيق',
    'display:block;width:100%;margin:12px 0 0;background:#3a1420;color:#f7e7c5;border:1px solid #c79a4b;font-weight:700'
  );

  const buttons = [headerButton, loginButton].filter(Boolean);
  if (standalone()) buttons.forEach(button => button.hidden = true);

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferredPrompt = event;
    buttons.forEach(button => button.hidden = false);
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    buttons.forEach(button => button.hidden = true);
    alert('تم تثبيت منظومة أزهى على جهازك بنجاح.');
  });

  async function install() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      return;
    }
    alert(
      'لتثبيت منظومة أزهى:\\n\\n' +
      'أندرويد: افتح القائمة ⋮ في Chrome ثم اختر "تثبيت التطبيق" أو "إضافة إلى الشاشة الرئيسية".\\n\\n' +
      'الكمبيوتر: افتح المنظومة في Chrome أو Edge، ثم اختر رمز التثبيت بجانب شريط العنوان أو من القائمة "تثبيت هذا الموقع كتطبيق".\\n\\n' +
      'iPhone: افتحها في Safari ثم مشاركة ← إضافة إلى الشاشة الرئيسية.'
    );
  }
  buttons.forEach(button => button.addEventListener('click', install));

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' })
        .catch(error => console.warn('Azha offline shell registration failed:', error));
    });
  }
})();
