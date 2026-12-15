// Çerez onayı — Google Consent Mode v2, "temel mod": Google Analytics SADECE ziyaretçi "Kabul et" derse yüklenir.
// Reddedilirse ya da seçim yapılmazsa Google'a hiçbir istek gitmez. Seçim tarayıcıda (localStorage) saklanır.
// Hem uygulama sayfasında (web/index.html) hem statik tanıtım sayfalarında (tools/seo_build.dart) kullanılır.
// Seçimi değiştirmek için: agCookieSettings()  (sayfa altındaki "Çerez ayarları" bağlantısı)
(function () {
  var KEY = 'ag_consent_v1';
  var GA_ID = 'G-9ZHTQK7TY7';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('consent', 'default', {
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied'
  });

  var loaded = false;
  function loadGa() {
    if (loaded) return;
    loaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }
  function getChoice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function setChoice(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* gizli sekme */ } }
  function removeGaCookies() {
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name === '_ga' || name.indexOf('_ga_') === 0) {
        var host = location.hostname.replace(/^www\./, '');
        ['', '; domain=' + host, '; domain=.' + host].forEach(function (d) {
          document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
        });
      }
    });
  }
  function apply(v) {
    if (v === 'granted') {
      gtag('consent', 'update', { analytics_storage: 'granted' });
      loadGa();
    } else if (v === 'denied') {
      gtag('consent', 'update', { analytics_storage: 'denied' });
      removeGaCookies();
    }
  }
  apply(getChoice());

  var T = {
    tr: { text: 'Siteyi çalıştırmak için gerekli kayıtları kullanıyoruz. İzin verirseniz ziyaret istatistikleri için Google Analytics çerezlerini de kullanırız.', accept: 'Kabul et', reject: 'Reddet', policy: 'Çerez Politikası', label: 'Çerez tercihi' },
    en: { text: 'We use the storage needed to run the site. With your permission we also use Google Analytics cookies for visit statistics.', accept: 'Accept', reject: 'Reject', policy: 'Cookie Policy', label: 'Cookie choice' },
    de: { text: 'Wir nutzen die für den Betrieb der Seite nötige Speicherung. Mit Ihrer Erlaubnis verwenden wir zusätzlich Google-Analytics-Cookies für Besuchsstatistiken.', accept: 'Akzeptieren', reject: 'Ablehnen', policy: 'Cookie-Richtlinie', label: 'Cookie-Auswahl' },
    fr: { text: 'Nous utilisons le stockage nécessaire au fonctionnement du site. Avec votre accord, nous utilisons aussi des cookies Google Analytics pour les statistiques de visite.', accept: 'Accepter', reject: 'Refuser', policy: 'Politique de cookies', label: 'Choix des cookies' },
    es: { text: 'Usamos el almacenamiento necesario para que el sitio funcione. Con tu permiso, también usamos cookies de Google Analytics para estadísticas de visitas.', accept: 'Aceptar', reject: 'Rechazar', policy: 'Política de cookies', label: 'Elección de cookies' },
    it: { text: 'Usiamo la memorizzazione necessaria al funzionamento del sito. Con il tuo consenso usiamo anche cookie di Google Analytics per le statistiche delle visite.', accept: 'Accetta', reject: 'Rifiuta', policy: 'Cookie policy', label: 'Scelta dei cookie' },
    nl: { text: 'We gebruiken de opslag die nodig is om de site te laten werken. Met je toestemming gebruiken we ook Google Analytics-cookies voor bezoekstatistieken.', accept: 'Accepteren', reject: 'Weigeren', policy: 'Cookiebeleid', label: 'Cookiekeuze' },
    ru: { text: 'Мы используем хранилище, необходимое для работы сайта. С вашего согласия мы также используем cookie Google Analytics для статистики посещений.', accept: 'Принять', reject: 'Отклонить', policy: 'Политика cookie', label: 'Выбор cookie' },
    ar: { text: 'نستخدم التخزين اللازم لتشغيل الموقع. وبموافقتك نستخدم أيضًا ملفات تعريف الارتباط من Google Analytics لإحصاءات الزيارات.', accept: 'قبول', reject: 'رفض', policy: 'سياسة ملفات تعريف الارتباط', label: 'اختيار ملفات تعريف الارتباط' }
  };
  var hob = location.hostname.indexOf('horseonboard') >= 0 || /[?&]marka=hob/.test(location.search);

  function pickLang() {
    // Statik sayfa: sayfanın dili. Uygulama: seçili uygulama dili → ?dil= → tarayıcı dili.
    var l = document.documentElement.getAttribute('data-page-lang');
    if (l) return T[l] ? l : 'en'; // statik sayfanın dili kesindir (tr sayfası sadece atgitsin'de)
    if (!l) {
      try { l = (localStorage.getItem('flutter.app_language') || '').replace(/"/g, ''); } catch (e) { l = ''; }
      if (!l) l = new URLSearchParams(location.search).get('dil') || (navigator.language || 'en');
    }
    l = String(l).slice(0, 2).toLowerCase();
    if (!hob) return 'tr';
    return T[l] ? l : 'en';
  }
  function policyUrl(l) {
    var pageLang = document.documentElement.getAttribute('data-page-lang');
    if (pageLang ? pageLang === 'tr' : !hob) return '/cerez-politikasi/';
    if (l === 'en' || l === 'tr') return '/cookies/';
    return '/' + l + '/cookies/';
  }

  function show() {
    var old = document.getElementById('ag-consent');
    if (old) old.parentNode.removeChild(old);
    var l = pickLang(), t = T[l];
    var box = document.createElement('div');
    box.id = 'ag-consent';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', t.label);
    box.lang = l;
    if (l === 'ar') box.dir = 'rtl';
    box.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483646;max-width:720px;margin:0 auto;' +
      'background:#16263A;color:#E6EDF5;border:1px solid rgba(255,255,255,.2);border-radius:16px;padding:16px 18px;' +
      'box-shadow:0 8px 30px rgba(0,0,0,.45);font:15px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif';
    var btn = 'flex:1 1 140px;min-height:44px;padding:10px 18px;border-radius:12px;border:1px solid rgba(255,255,255,.35);' +
      'background:#0E1A27;color:#fff;font-weight:700;font-size:15px;line-height:1.2;font-family:inherit;cursor:pointer';
    var p = document.createElement('p');
    p.style.cssText = 'margin:0 0 12px';
    p.appendChild(document.createTextNode(t.text + ' '));
    var a = document.createElement('a');
    a.href = policyUrl(l);
    a.textContent = t.policy;
    a.style.color = '#F08A45';
    p.appendChild(a);
    var row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap';
    [['granted', t.accept], ['denied', t.reject]].forEach(function (b) {
      var el = document.createElement('button');
      el.type = 'button';
      el.textContent = b[1];
      el.style.cssText = btn;
      el.addEventListener('click', function () {
        setChoice(b[0]);
        apply(b[0]);
        box.parentNode.removeChild(box);
      });
      row.appendChild(el);
    });
    box.appendChild(p);
    box.appendChild(row);
    document.body.appendChild(box);
  }

  window.agCookieSettings = show;
  if (!getChoice()) {
    if (document.body) show();
    else document.addEventListener('DOMContentLoaded', show);
  }
})();
