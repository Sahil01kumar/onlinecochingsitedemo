(function () {
  document.addEventListener('submit', function (event) {
    var form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    event.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    var data = new FormData(form);
    var rows = [];
    data.forEach(function (value, key) {
      if (String(value).trim()) rows.push(key.replace(/[-_]/g, ' ') + ': ' + value);
    });
    var subject = encodeURIComponent('Online Coaching Enquiry');
    var body = encodeURIComponent(rows.join('\n') + '\n\nSent from StudyLab Online Coaching website.');
    window.location.href = 'mailto:info@youngxcode.com?subject=' + subject + '&body=' + body;
  });
})();