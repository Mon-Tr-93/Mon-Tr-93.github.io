// Bakery & Pastries - main script

// 1. Mobile navigation toggle
var toggle = document.getElementById('nav-toggle');
var links = document.getElementById('nav-links');
if (toggle && links) {
  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// 2. Contact form validation
var form = document.getElementById('contact-form');
var statusBox = document.getElementById('form-status');
if (form && statusBox) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var name = document.getElementById('name').value.trim();
    var email = document.getElementById('email').value.trim();
    var subject = document.getElementById('subject').value.trim();
    var message = document.getElementById('message').value.trim();
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    statusBox.className = 'status-error';
    if (!name || !email || !subject || !message) {
      statusBox.textContent = 'Please fill in all fields.';
    } else if (!emailPattern.test(email)) {
      statusBox.textContent = 'Please enter a valid email address.';
    } else {
      statusBox.className = '';
      statusBox.textContent = 'Thank you, ' + name + '! Your message has been received.';
      form.reset();
    }
  });
}

// 3. Order buttons and order form
var orderForm = document.getElementById('order-form');
if (orderForm) {
  var orderStatus = document.getElementById('order-status');
  Array.prototype.forEach.call(document.querySelectorAll('.order-button'), function (button) {
    button.addEventListener('click', function () {
      document.getElementById('item').value = button.getAttribute('data-item');
      orderStatus.textContent = button.getAttribute('data-item') + ' selected. Fill in your details to order.';
      orderStatus.className = '';
      document.getElementById('order').scrollIntoView();
      document.getElementById('quantity').focus();
    });
  });
  orderForm.addEventListener('submit', function (event) {
    event.preventDefault();
    var item = document.getElementById('item').value;
    var quantity = Number(document.getElementById('quantity').value);
    var customer = document.getElementById('customer').value.trim();
    var phone = document.getElementById('phone').value.trim();
    orderStatus.className = 'status-error';
    if (!(quantity >= 1 && quantity <= 50 && Math.floor(quantity) === quantity)) {
      orderStatus.textContent = 'Please enter a quantity from 1 to 50.';
    } else if (!customer || !/^[0-9+ ]{7,20}$/.test(phone)) {
      orderStatus.textContent = 'Please enter your name and a valid phone number.';
    } else {
      orderStatus.className = '';
      orderStatus.textContent = 'Thank you, ' + customer + '! Your order of ' + quantity + ' x ' + item + ' has been received.';
      orderForm.reset();
    }
  });
}
