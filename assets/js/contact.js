/* =========================================
   G-FORCE CONTACT FORM
   WhatsApp Enquiry Integration
========================================= */

(function () {

  'use strict';

  var form = document.getElementById('enquiry-form');

  if (!form) return;

  // Company WhatsApp number
  var whatsappNumber = '919001947003';

  var status = document.getElementById('form-status');


  // =========================================
  // FORM FIELDS
  // =========================================

  var fields = {
    name: document.getElementById('name'),
    mobile: document.getElementById('mobile'),
    email: document.getElementById('email'),
    service: document.getElementById('service'),
    position: document.getElementById('position'),
    subject: document.getElementById('subject'),
    message: document.getElementById('message')
  };


  // =========================================
  // URL PARAMETER PREFILL
  // =========================================

  var params = new URLSearchParams(window.location.search);

  // Prefill service
  if (params.has('service')) {

    var serviceValue = params.get('service');

    var serviceOption = Array.from(fields.service.options).find(
      function (option) {

        return option.value.toLowerCase() ===
          serviceValue.trim().toLowerCase();

      }
    );

    if (serviceOption) {
      fields.service.value = serviceOption.value;
    }

  }

  // Prefill position
  if (params.has('position') && fields.position) {

    var positionValue = params.get('position');

    var positionOption = Array.from(fields.position.options).find(
      function (option) {

        return option.value.toLowerCase() ===
          positionValue.trim().toLowerCase();

      }
    );

    if (positionOption) {
      fields.position.value = positionOption.value;
    }

  }

  // Prefill subject
  if (params.has('subject')) {

    fields.subject.value = params.get('subject');

  }


  // =========================================
  // ERROR HANDLING
  // =========================================

  function showError(field, message) {

    var error = document.getElementById(field.id + '-error');

    if (error) {
      error.textContent = message;
    }

    field.setAttribute('aria-invalid', 'true');

  }


  function clearError(field) {

    var error = document.getElementById(field.id + '-error');

    if (error) {
      error.textContent = '';
    }

    field.removeAttribute('aria-invalid');

  }


  // =========================================
  // FIELD VALIDATION
  // =========================================

  function validateField(field) {

    var value = field.value.trim();

    clearError(field);


    // Required field
    if (!value) {

      showError(field, 'This field is required.');

      return false;

    }


    // Full name
    if (field.id === 'name') {

      if (value.length < 2) {

        showError(field, 'Please enter your full name.');

        return false;

      }

      if (!/^[\p{L}\s.'-]+$/u.test(value)) {

        showError(field, 'Please enter a valid name.');

        return false;

      }

    }


    // Mobile number
    if (field.id === 'mobile') {

      var mobile = value.replace(/[\s()-]/g, '');

      if (!/^(?:\+?91)?[6-9]\d{9}$/.test(mobile)) {

        showError(
          field,
          'Please enter a valid 10-digit mobile number.'
        );

        return false;

      }

    }


    // Email
    if (field.id === 'email') {

      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(value)) {

        showError(field, 'Please enter a valid email address.');

        return false;

      }

    }


    // Subject
    if (field.id === 'subject') {

      if (value.length < 3) {

        showError(field, 'Please enter a valid subject.');

        return false;

      }

    }


    // Message
    if (field.id === 'message') {

      if (value.length < 10) {

        showError(
          field,
          'Please enter at least 10 characters.'
        );

        return false;

      }

    }

    return true;

  }


  // =========================================
  // CLEAR ERRORS WHILE TYPING
  // =========================================

  Object.keys(fields).forEach(function (key) {

    var field = fields[key];

    if (!field) return;

    field.addEventListener('input', function () {

      clearError(field);

    });

    field.addEventListener('change', function () {

      clearError(field);

    });

  });


  // =========================================
  // CAREER DETECTION
  // =========================================

  function isCareerEnquiry(service, position) {

    return (
      service === 'Career / Job Application' ||
      (position && position.trim() !== '')
    );

  }


  // =========================================
  // FORM SUBMISSION
  // =========================================

  form.addEventListener('submit', function (event) {

    event.preventDefault();

    status.textContent = '';
    status.className = 'mt-3 text-sm';


    // Validate all required fields
    var requiredFields = [
      fields.name,
      fields.mobile,
      fields.email,
      fields.service,
      fields.subject,
      fields.message
    ];

    var isValid = true;
    var firstInvalidField = null;

    requiredFields.forEach(function (field) {

      if (!validateField(field)) {

        isValid = false;

        if (!firstInvalidField) {
          firstInvalidField = field;
        }

      }

    });


    // Stop if validation fails
    if (!isValid) {

      status.textContent =
        'Please correct the highlighted fields before submitting.';

      status.classList.add('text-red-400');

      if (firstInvalidField) {
        firstInvalidField.focus();
      }

      return;

    }


    // =========================================
    // GET FORM VALUES
    // =========================================

    var name = fields.name.value.trim();

    var mobile = fields.mobile.value.trim();

    var email = fields.email.value.trim();

    var service = fields.service.value.trim();

    var position = fields.position
      ? fields.position.value.trim()
      : '';

    var subject = fields.subject.value.trim();

    var message = fields.message.value.trim();


    // =========================================
    // CAREER VS GENERAL
    // =========================================

    var career = isCareerEnquiry(service, position);


    // =========================================
    // WHATSAPP MESSAGE TEMPLATE
    // =========================================

    var introLine = career
      ? 'I would like to apply for a position at your company.\n\n'
      : 'I would like to enquire about your services.\n\n';

    var whatsappMessage =

      'Hello Shirsath Engineering Services Team,\n\n' +

      introLine +

      '--------------------------------\n' +
      'CUSTOMER DETAILS\n' +
      '--------------------------------\n\n' +

      'Full Name: ' + name + '\n' +

      'Mobile Number: ' + mobile + '\n' +

      'Email Address: ' + email + '\n\n' +

      '--------------------------------\n' +
      (career ? 'APPLICATION DETAILS\n' : 'ENQUIRY DETAILS\n') +
      '--------------------------------\n\n' +

      'Service Interested In: ' + service + '\n' +

      (career
        ? 'Position Applying For: ' +
          (position || 'Not specified') + '\n'
        : '') +

      'Subject: ' + subject + '\n' +

      'Message: ' + message + '\n\n' +

      '--------------------------------\n\n' +

      'Regards,\n' +
      name;


    // =========================================
    // GENERATE WHATSAPP URL
    // =========================================

    var whatsappURL =

      'https://wa.me/' +
      whatsappNumber +
      '?text=' +
      encodeURIComponent(whatsappMessage);


    // Show status
    status.textContent = 'Opening WhatsApp...';

    status.classList.add('text-green-400');


    // Open WhatsApp
    var whatsappWindow = window.open(
      whatsappURL,
      '_blank'
    );


    // Prevent the new tab from accessing this page
    if (whatsappWindow) {

      whatsappWindow.opener = null;

    } else {

      // Fallback if popup is blocked
      window.location.href = whatsappURL;

    }

  });



  // =========================================
  // CAREER APPLICATION - OPEN GMAIL DIRECTLY
  // =========================================

  document.querySelectorAll('a[href^="mailto:"]').forEach(function (link) {

    link.addEventListener('click', function (event) {

      event.preventDefault();

      var mailtoURL = new URL(link.href);

      var recipient = mailtoURL.pathname;
      var subject = mailtoURL.searchParams.get('subject') || '';
      var body = mailtoURL.searchParams.get('body') || '';

      var gmailURL = new URL('https://mail.google.com/mail/u/0/');

      gmailURL.searchParams.set('view', 'cm');
      gmailURL.searchParams.set('fs', '1');
      gmailURL.searchParams.set('to', recipient);
      gmailURL.searchParams.set('su', subject);
      gmailURL.searchParams.set('body', body);

      window.open(gmailURL.toString(), '_blank', 'noopener');

    });

  });


})();