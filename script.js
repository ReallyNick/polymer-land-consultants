(function () {
  'use strict';

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  var form = document.getElementById('inquiry-form');
  if (!form) return;
  var errorBox = document.getElementById('form-error');
  var confirmBox = document.getElementById('confirm');
  var summary = document.getElementById('confirm-summary');
  var nameOut = document.getElementById('confirm-name');
  var resetBtn = document.getElementById('confirm-reset');

  function looksLikeContact(v) {
    var email = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var digits = v.replace(/\D/g, '');
    var phoneChars = /^[\d\s()+.\-]+$/;
    return email.test(v) || (phoneChars.test(v) && digits.length >= 7);
  }

  var fields = [
    { id: 'name', valid: function (v) { return v !== ''; } },
    { id: 'contact', valid: looksLikeContact },
    { id: 'location', valid: function (v) { return v !== ''; } },
    { id: 'service', valid: function (v) { return v !== ''; } }
  ];

  function setState(id, ok) {
    var el = document.getElementById(id);
    el.classList.toggle('invalid', !ok);
    el.setAttribute('aria-invalid', ok ? 'false' : 'true');
    var err = document.getElementById('err-' + id);
    if (err) err.hidden = ok;
  }

  function addRow(label, value) {
    if (!value) return;
    var dt = document.createElement('dt');
    dt.textContent = label;
    var dd = document.createElement('dd');
    dd.textContent = value;
    summary.appendChild(dt);
    summary.appendChild(dd);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    var firstBad = null;
    fields.forEach(function (f) {
      var el = document.getElementById(f.id);
      var valid = f.valid(el.value.trim());
      setState(f.id, valid);
      if (!valid) { ok = false; if (!firstBad) firstBad = el; }
    });
    errorBox.hidden = ok;
    if (!ok) { if (firstBad) firstBad.focus(); return; }

    var name = document.getElementById('name').value.trim();
    var first = name.split(/\s+/)[0];
    nameOut.textContent = first ? ', ' + first : '';
    summary.textContent = '';
    addRow('Name', name);
    addRow('Phone / Email', document.getElementById('contact').value.trim());
    addRow('Parcel / Location', document.getElementById('location').value.trim());
    addRow('Service Needed', document.getElementById('service').value);
    addRow('Project Details', document.getElementById('details').value.trim());

    form.hidden = true;
    confirmBox.hidden = false;
    confirmBox.focus();
    confirmBox.scrollIntoView({ block: 'center', behavior: 'smooth' });
  });

  function clearIfFixed(e) {
    var el = e.target;
    var f = fields.filter(function (x) { return x.id === el.id; })[0];
    if (f && el.classList.contains('invalid') && f.valid(el.value.trim())) setState(f.id, true);
  }
  form.addEventListener('input', clearIfFixed);
  form.addEventListener('change', clearIfFixed);

  resetBtn.addEventListener('click', function () {
    form.reset();
    fields.forEach(function (f) { setState(f.id, true); });
    errorBox.hidden = true;
    confirmBox.hidden = true;
    form.hidden = false;
    document.getElementById('name').focus();
  });
})();
