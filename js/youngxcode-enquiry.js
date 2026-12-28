(function () {
  document.addEventListener('submit', function (event) {
    var form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    if (!form.matches('.yx-enquiry-form, #contactForm')) return;
    event.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    var data = new FormData(form);
    var rows = [];
    data.forEach(function (value, key) {
      if (String(value).trim()) rows.push(key.replace(/[-_]/g, ' ') + ': ' + value);
    });
    var enteredSubject = String(data.get('subject') || '').trim();
    var subject = encodeURIComponent(enteredSubject || (form.id === 'contactForm' ? 'Website Contact Enquiry' : 'Online Coaching Enquiry'));
    var body = encodeURIComponent(rows.join('\n') + '\n\nSent from the StudyLab Online Coaching website.\nWebsite: https://youngxcode.com');
    window.location.href = 'mailto:info@youngxcode.com?subject=' + subject + '&body=' + body;
  });
})();