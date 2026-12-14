/* Validates the enquiry form and hands the message to WhatsApp. No backend. */
(function () {
  var form = document.getElementById('enquiry-form');
  if (!form) return;
  var status = document.getElementById('form-status');

  var params = new URLSearchParams(location.search);
  var service = params.get('service');
  if (service && Array.from(form.service.options).some(function (o) { return o.value === service; })) form.service.value = service;
  if (params.get('subject')) form.subject.value = params.get('subject').slice(0, 120);

  var rules = {
    name: function (v) { return v.length >= 2 ? '' : 'Enter your full name.'; },
    mobile: function (v) {
      var d = v.replace(/[\s()-]/g, '');
      return /^(\+91|91|0)?[6-9]\d{9}$/.test(d) || /^\+(?!91)\d{8,15}$/.test(d) ? '' : 'Enter a valid mobile number, for example 98765 43210.';
    },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Enter a valid email address.'; },
    service: function (v) { return v ? '' : 'Choose a service.'; },
    subject: function (v) { return v.length >= 3 ? '' : 'Enter a subject.'; },
    message: function (v) { return v.length >= 10 ? '' : 'Write at least 10 characters.'; }
  };

  function check(key) {
    var field = form.elements[key], msg = rules[key](field.value.trim());
    field.setAttribute('aria-invalid', !!msg);
    document.getElementById(key + '-error').textContent = msg;
    return !msg;
  }
  Object.keys(rules).forEach(function (key) {
    form.elements[key].addEventListener('input', function () {
      if (form.elements[key].getAttribute('aria-invalid') === 'true') check(key);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = Object.keys(rules).filter(function (k) { return !check(k); });
    if (bad.length) { form.elements[bad[0]].focus(); status.textContent = ''; return; }
    var v = function (k) { return form.elements[k].value.trim(); };
    var text = 'Hello G-FORCE Team,\n\nI would like to enquire about your services.\n\n' +
      'Name: ' + v('name') + '\n\nMobile: ' + v('mobile') + '\n\nEmail: ' + v('email') + '\n\n' +
      'Service Interested In: ' + v('service') + '\n\nSubject: ' + v('subject') + '\n\nMessage:\n' + v('message') + '\n\n' +
      'I would like to know more about your services and discuss my requirements.\n\nThank you.';
    var url = GF.whatsapp(text);
    status.innerHTML = 'Opening WhatsApp. Press <strong>Send</strong> there to deliver your enquiry. <a class="text-gold2 underline" target="_blank" rel="noopener" href="' + url + '">Open WhatsApp again</a>';
    var win = window.open(url, '_blank');
    if (win) win.opener = null; else location.href = url;
  });
})();
