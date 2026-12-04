(function () {
  'use strict';

  // Mobile menu toggle
  var menuBtn = document.querySelector('.menu-toggle');
  var mobileNav = document.getElementById('mobile-nav');

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function () {
      var isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!isOpen));
      mobileNav.hidden = isOpen;
    });

    var mobileLinks = mobileNav.querySelectorAll('a');
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        menuBtn.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  // Wholesale Inquiry Form — composes pre-filled mailto + instant confirmation UI
  var form = document.getElementById('wholesale-form');
  var errorBox = document.getElementById('form-error');
  var confirmation = document.getElementById('form-confirmation');
  var summaryEl = document.getElementById('confirm-summary');
  var mailtoBtn = document.getElementById('mailto-launch');
  var copyBtn = document.getElementById('copy-inquiry');
  var copyStatus = document.getElementById('copy-status');
  var resetBtn = document.getElementById('reset-form');
  var lastPlainText = '';

  if (form && confirmation && summaryEl && mailtoBtn) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var name = document.getElementById('inq-name').value.trim();
      var company = document.getElementById('inq-company').value.trim();
      var email = document.getElementById('inq-email').value.trim();
      var type = document.getElementById('inq-type').value;
      var message = document.getElementById('inq-message').value.trim();

      if (!name || !company || !email || !message) {
        errorBox.textContent = 'Please complete your name, company, work email, and project details.';
        errorBox.hidden = false;
        return;
      }

      if (email.indexOf('@') === -1 || email.indexOf('.') === -1) {
        errorBox.textContent = 'Please enter a valid work email address.';
        errorBox.hidden = false;
        return;
      }

      errorBox.hidden = true;

      var subject = 'Brightmark USA Wholesale Inquiry (' + type + ') — ' + company;
      var bodyLines = [
        'Hello Brightmark USA Team,',
        '',
        'Inquiry Type: ' + type,
        'Name: ' + name,
        'Company: ' + company,
        'Email: ' + email,
        '',
        'Project Details:',
        message,
        '',
        'Sent via brightmarkusa.com'
      ];
      lastPlainText = 'To: david@brightmarkusa.com\nSubject: ' + subject + '\n\n' + bodyLines.join('\n');

      var mailtoHref =
        'mailto:david@brightmarkusa.com?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(bodyLines.join('\n'));

      mailtoBtn.setAttribute('href', mailtoHref);
      summaryEl.textContent =
        'To: david@brightmarkusa.com\n' +
        'Subject: ' + subject + '\n' +
        'From: ' + name + ' (' + company + ' · ' + email + ')\n' +
        'Program: ' + type;

      copyStatus.textContent = '';
      form.hidden = true;
      confirmation.hidden = false;
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (!lastPlainText) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(lastPlainText).then(
            function () {
              copyStatus.textContent = 'Inquiry details copied to clipboard.';
            },
            function () {
              copyStatus.textContent = 'Use "Open in Email Client" above to send directly to david@brightmarkusa.com.';
            }
          );
        } else {
          copyStatus.textContent = 'Use "Open in Email Client" above to send directly to david@brightmarkusa.com.';
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        confirmation.hidden = true;
        form.hidden = false;
        copyStatus.textContent = '';
      });
    }
  }
})();
