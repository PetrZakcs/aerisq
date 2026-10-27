(function(){
  var box = document.querySelector('.aqx'); if(!box) return;
  var form = box.querySelector('.aqx-form'), done = box.querySelector('.aqx-done'), err = box.querySelector('.aqx-err'), btn = box.querySelector('.aqx-btn');
  var sector = box.getAttribute('data-sector'), later = box.getAttribute('data-later');
  var esc = function(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); };
  var utm = (function(){ var q = new URLSearchParams(location.search), k = ['utm_source','utm_medium','utm_campaign'], saved = {}, now = {};
    try { saved = JSON.parse(sessionStorage.getItem('aq_utm') || '{}'); } catch(e) {}
    k.forEach(function(x){ if(q.get(x)) now[x] = q.get(x); });
    var u = Object.keys(now).length ? now : saved; try { sessionStorage.setItem('aq_utm', JSON.stringify(u)); } catch(e) {}
    return u; })();
  var picked = function(name){ return [].slice.call(form.querySelectorAll('input[name="'+name+'"]:checked')).map(function(i){ return i.value; }); };
  form.addEventListener('change', function(){ err.textContent = ''; });
  form.addEventListener('submit', function(e){
    e.preventDefault();
    if(form.querySelector('.aqx-hp').value) return;
    var needs = picked('need'), size = picked('size')[0] || '', when = picked('when')[0] || '';
    var name = form.elements.name.value.trim(), email = form.elements.email.value.trim(), phone = form.elements.phone.value.trim();
    var missing = [];
    if(!needs.length) missing.push('co chcete řešit');
    if(!size) missing.push('velikost provozu');
    if(!when) missing.push('kdy začít');
    if(!name) missing.push('jméno');
    var okMail = /^\S+@\S+\.\S+$/.test(email); form.elements.email.classList.toggle('bad', !!email && !okMail);
    if(!okMail) missing.push('e-mail');
    if(missing.length){ err.textContent = 'Doplňte prosím: ' + missing.join(', ') + '.'; return; }
    btn.disabled = true; btn.textContent = 'Odesílám…';
    var hot = when !== later;
    var details = ['Řeší: ' + needs.join(', '), 'Velikost: ' + size, 'Začátek: ' + when].join(' | ');
    var failed = false;
    fetch('/api/submit-demo-lead', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({
      name: name, email: email, phone: phone, company: '', sector: sector, scenario: 'case_study_' + (hot ? 'call' : 'later'), lang: 'cs',
      utmSource: utm.utm_source || '', utmMedium: utm.utm_medium || '', utmCampaign: utm.utm_campaign || '', details: details, demoHp: '' }) })
      .then(function(r){ if(!r.ok) failed = true; }, function(){ failed = true; })
      .then(function(){
        var first = esc(name.split(' ')[0]);
        var cal = 'https://calendly.com/petr-aerisq/aerisq?embed_domain=' + encodeURIComponent(location.hostname) + '&embed_type=Inline&hide_gdpr_banner=1&name=' + encodeURIComponent(name) + '&email=' + encodeURIComponent(email);
        done.innerHTML = (hot
          ? '<h3>Díky, ' + first + '. Vyberte si termín.</h3><p>Hovor trvá 30 minut a připravíme ho na to, co jste vybrali. Potvrzení přijde na ' + esc(email) + '.</p><iframe class="aqx-cal" title="Výběr termínu hovoru" src="' + cal + '" loading="lazy"></iframe>'
          : '<h3>Díky, ' + first + '.</h3><p>Ozveme se e-mailem s krátkým shrnutím. Kdybyste chtěli mluvit dřív, <a href="' + cal + '">vyberte si termín tady</a>.</p>')
          + (failed ? '<p style="color:#f87171">Odeslání se nepovedlo. Napište nám prosím na <a href="mailto:petr@aerisq.cz">petr@aerisq.cz</a>.</p>' : '');
        form.hidden = true; done.hidden = false;
        box.scrollIntoView({ block: 'start', behavior: 'smooth' });
      });
  });
})();
