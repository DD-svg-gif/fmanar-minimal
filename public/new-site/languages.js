/* Preview-only localization. Translations are bundled locally; no visitor data
   or form contents are sent to a translation service. */
(() => {
  'use strict';
  const languages = {en:'English',ar:'العربية',es:'Español',zh:'中文',fr:'Français',ja:'日本語',ko:'한국어',ru:'Русский'};
  const storageKey = 'fmanar-language';
  const originalTitle = document.title;
  const normalize = value => String(value || '').toLowerCase().split(/[-_]/)[0];
  function detect(preferred) {
    for (const value of preferred || []) { const code=normalize(value); if(Object.hasOwn(languages,code)) return code; }
    return 'en';
  }
  function saved() { try { const value=localStorage.getItem(storageKey); return Object.hasOwn(languages,value)?value:null; } catch { return null; } }
  let locale = saved() || detect(navigator.languages?.length ? navigator.languages : [navigator.language]);
  let dictionaries = {}, loaded = false, pending = false;
  const originals = new WeakMap();
  const attributes = new WeakMap();
  const normalized = value => String(value).replace(/\s+/g,' ').trim();
  const aliases = {
    '首页方案预览 · PREVIEW ONLY · 表单不会发送':'Concept preview · PREVIEW ONLY · This form does not send',
    '预览提交成功。本演示未发送邮件、未保存个人资料。':'Preview submission successful. No email was sent and no personal details were stored.',
    "A whole home, a designer's brief, or a single piece. Share what you have in mind and our team will contact you by email to discuss the next step.":'A whole home, a designer’s brief, or a single piece. Share what you have in mind and our team will contact you using the details you provide to discuss the next step.'
  };
  function t(value) {
    const key=aliases[normalized(value)]||normalized(value);
    if(/^(?:© )?FMANAR(?: HOME)?$/.test(key)||/^[\w.+-]+@[\w.-]+\.[a-z]+$/i.test(key))return key;
    if(locale==='en') return key;
    const dict=dictionaries[locale]||{};
    if(dict[key]) return dict[key];
    const arrow=key.match(/^(.*?)\s*([↗↓])$/);if(arrow&&dict[arrow[1]])return dict[arrow[1]]+' '+arrow[2];
    // Product counts are assembled after the room/style filters change.
    const count=key.match(/^(\d+) pieces · (.+)$/);
    if(count) return count[1]+' '+t('pieces')+' · '+t(count[2]);
    return key;
  }
  function translateNode(node) {
    const value=node.nodeValue;
    let state=originals.get(node);
    // A new value written by the product renderer becomes the new English source.
    if(!state || value!==state.rendered) state={source:value,rendered:value};
    const key=normalized(state.source);
    if(!key) return;
    const leading=state.source.match(/^\s*/)[0],trailing=state.source.match(/\s*$/)[0];
    const result=leading+t(key)+trailing;
    if(value!==result) node.nodeValue=result;
    state.rendered=result; originals.set(node,state);
  }
  function translateAttribute(element,name) {
    let states=attributes.get(element);if(!states){states={};attributes.set(element,states)}
    const value=element.getAttribute(name);let state=states[name];
    if(!state||value!==state.rendered)state={source:value,rendered:value};
    const result=t(state.source);if(value!==result)element.setAttribute(name,result);
    state.rendered=result;states[name]=state;
  }
  const observer=new MutationObserver(schedule);
  function observeContent(){
    // Analytics may add hidden nodes to body. Only observe site content so that
    // recorder mutations never trigger translation/recording feedback loops.
    document.querySelectorAll('header,main,footer,.preview-footer-nav,.social-contact,.fixed,.preview,#whatsapp-dialog').forEach(root=>observer.observe(root,{childList:true,subtree:true,characterData:true}));
  }
  function schedule() { if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;apply()})} }
  function apply() {
    if(!loaded)return;
    observer.disconnect();
    if(document.documentElement.lang!==locale)document.documentElement.lang=locale;
    const direction=locale==='ar'?'rtl':'ltr';if(document.documentElement.dir!==direction)document.documentElement.dir=direction;
    if(document.documentElement.dataset.language!==locale)document.documentElement.dataset.language=locale;
    const headlines={en:'Custom Furniture<br>for <em>Luxury Homes<br>&amp; Villas.</em>',ar:'أثاث مُصمّم خصيصًا<br><em>للمنازل الفاخرة<br>والفلل.</em>',es:'Muebles a medida<br>para <em>hogares de lujo<br>y villas.</em>',zh:'为豪宅与别墅<br>定制<em>全屋家具。</em>',fr:'Mobilier sur mesure<br>pour <em>maisons de luxe<br>et villas.</em>',ja:'高級住宅・ヴィラのための<br><em>オーダーメイド家具。</em>',ko:'고급 주택과 빌라를 위한<br><em>맞춤 제작 가구.</em>',ru:'Мебель на заказ<br>для <em>роскошных домов<br>и вилл.</em>'};
    const headline=document.querySelector('.hero h1');if(headline&&headline.dataset.locale!==locale){headline.innerHTML=headlines[locale];headline.dataset.locale=locale}
    document.querySelectorAll('select[name=country] option').forEach(option=>{if(!option.hasAttribute('value'))option.value=option.textContent});
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(node){return node.parentElement?.closest('script,style,textarea,[data-no-translate],.hero h1,.product-card h3,#gallery-title,#gallery-count,#count')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});
    const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);nodes.forEach(translateNode);
    document.querySelectorAll('[placeholder],[aria-label],img[alt]').forEach(element=>{
      if(element.closest('[data-no-translate]')||element.id==='gallery-image'||element.closest('.product-card'))return;
      for(const name of ['placeholder','aria-label','alt'])if(element.hasAttribute(name))translateAttribute(element,name);
    });
    const title=locale==='en'?originalTitle:(document.querySelector('h1')?.textContent.replace(/\s+/g,' ').trim()||t('Home'))+' | FMANAR';if(document.title!==title)document.title=title;
    const selector=document.getElementById('language-selector');if(selector){if(selector.value!==locale)selector.value=locale;const label=t('Language');if(selector.getAttribute('aria-label')!==label)selector.setAttribute('aria-label',label);const option=selector.querySelector('[value=auto]'),text=t('Automatic (device language)');if(option.textContent!==text)option.textContent=text}
    const email=document.querySelector('input[name=email]'),phone=document.querySelector('input[name=phone]');
    if(email&&phone)email.setCustomValidity(email.value.trim()||phone.value.trim()?'':t('Please enter your email address or WhatsApp / phone number.'));
    observeContent();
    document.dispatchEvent(new CustomEvent('fmanar:language',{detail:{locale}}));
  }
  function select(value,persist=true){locale=Object.hasOwn(languages,value)?value:'en';if(persist)try{localStorage.setItem(storageKey,locale)}catch{}apply()}
  const label=document.createElement('label');label.className='language-control';
  label.innerHTML='<span class="sr-only">Language</span><select id="language-selector" aria-label="Language" data-no-translate>'+Object.entries(languages).map(([code,name])=>'<option value="'+code+'" lang="'+code+'">'+name+'</option>').join('')+'<option value="auto">Automatic (device language)</option></select>';
  document.querySelector('header .menu')?.before(label);
  label.querySelector('select').value=locale;
  label.querySelector('select').addEventListener('change',event=>{if(event.target.value==='auto'){try{localStorage.removeItem(storageKey)}catch{}select(detect(navigator.languages?.length?navigator.languages:[navigator.language]),false)}else select(event.target.value)});
  window.addEventListener('storage',event=>{if(event.key===storageKey)select(saved()||detect(navigator.languages?.length?navigator.languages:[navigator.language]),false)});
  document.addEventListener('input',event=>{if(event.target.matches('input[name=email],input[name=phone]')){const email=document.querySelector('input[name=email]'),phone=document.querySelector('input[name=phone]');email.setCustomValidity(email.value.trim()||phone.value.trim()?'':t('Please enter your email address or WhatsApp / phone number.'))}});
  window.FMANAR_I18N={t,detect,select,refresh:schedule,get locale(){return locale}};
  document.documentElement.lang=locale;document.documentElement.dir=locale==='ar'?'rtl':'ltr';
  fetch('/new-site/translations.json').then(response=>{if(!response.ok)throw Error('Translation file unavailable');return response.json()}).then(data=>{dictionaries=data;loaded=true;apply()}).catch(()=>{locale='en';loaded=true;apply();console.warn('FMANAR: translation file unavailable; English fallback enabled.')});
})();

