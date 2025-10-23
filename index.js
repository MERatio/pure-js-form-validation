'use strict';

const form = document.querySelector('.js-form');
const emailInput = form.querySelector('#email');
const countryInput = form.querySelector('#country');
const postalCodeInput = form.querySelector('#postal-code');
const passwordInput = form.querySelector('#password');
const passwordConfirmInput = form.querySelector('#password-confirm');

const emailError = form.querySelector('.js-email-error-message');
const countryError = form.querySelector('.js-country-error-message');
const postalCodeError = form.querySelector('.js-postal-code-error-message');
const passwordError = form.querySelector('.js-password-error-message');
const passwordConfirmError = form.querySelector(
  '.js-password-confirm-error-message'
);

const resultMessage = document.querySelector('.js-result-message');

// Postal code regexes per country
const postalCodeRegexes = {
  US: /^\d{5}(-\d{4})?$/, // 12345 or 12345-6789
  CA: /^[A-Za-z]\d[A-Za-z] ?\d[A-Za-z]\d$/, // K1A 0B1
  UK: /^[A-Za-z]{1,2}\d[A-Za-z\d]? \d[A-Za-z]{2}$/, // SW1A 1AA (simplified)
  AU: /^\d{4}$/, // 4 digits
  DE: /^\d{5}$/, // 5 digits
};

// Validation functions
// Use setCustomValidity to use :user-valid, and :user-invalid CSS pseudo class
function validateEmail() {
  const email = emailInput.value.trim();
  let message = '';
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === '') {
    message = 'Email is required.';
  } else if (!emailPattern.test(email)) {
    message = 'Please enter a valid email address.';
  }
  emailInput.setCustomValidity(message);
  emailError.textContent = message;
  return !message;
}

function validateCountry() {
  const country = countryInput.value;
  let message = '';
  if (country === '') {
    message = 'Country is required.';
  }
  countryInput.setCustomValidity(message);
  countryError.textContent = message;
  return !message;
}

function validatePostalCode() {
  const postalCode = postalCodeInput.value.trim();
  const selectedCountry = countryInput.value;
  let message = '';

  if (postalCode === '') {
    message = 'Postal Code is required.';
  } else if (selectedCountry === '') {
    message = 'Please select a country first.';
  } else {
    const postalCodePattern = postalCodeRegexes[selectedCountry];
    if (!postalCodePattern.test(postalCode)) {
      message = `Please enter a valid postal code for ${
        countryInput.options[countryInput.selectedIndex].text
      }.`;
    }
  }
  postalCodeInput.setCustomValidity(message);
  postalCodeError.textContent = message;
  return !message;
}

function validatePassword() {
  const password = passwordInput.value;
  let message = '';
  if (password === '') {
    message = 'Password is required.';
  } else if (password.length < 6) {
    message = 'Password must be at least 6 characters.';
  }
  passwordInput.setCustomValidity(message);
  passwordError.textContent = message;
  return !message;
}

function validatePasswordConfirm() {
  const password = passwordInput.value;
  const passwordConfirmation = passwordConfirmInput.value;
  let message = '';
  if (passwordConfirmation === '') {
    message = 'Please confirm your password.';
  } else if (password !== passwordConfirmation) {
    message = 'Passwords do not match.';
  }
  passwordConfirmInput.setCustomValidity(message);
  passwordConfirmError.textContent = message;
  return !message;
}

// Validate on input and blur events.
emailInput.addEventListener('input', validateEmail);
emailInput.addEventListener('blur', validateEmail);

countryInput.addEventListener('change', () => {
  validateCountry();
  validatePostalCode(); // Revalidate postal code when country changes.
});
countryInput.addEventListener('blur', validateCountry);

postalCodeInput.addEventListener('input', validatePostalCode);
postalCodeInput.addEventListener('blur', validatePostalCode);

passwordInput.addEventListener('input', () => {
  validatePassword();
  validatePasswordConfirm();
});
passwordInput.addEventListener('blur', () => {
  validatePassword();
  validatePasswordConfirm();
});

passwordConfirmInput.addEventListener('input', validatePasswordConfirm);
passwordConfirmInput.addEventListener('blur', validatePasswordConfirm);

form.addEventListener('submit', (e) => {
  e.preventDefault();

  resultMessage.textContent = '';

  const validEmail = validateEmail();
  const validCountry = validateCountry();
  const validPostal = validatePostalCode();
  const validPass = validatePassword();
  const validPassConf = validatePasswordConfirm();

  if (validEmail && validCountry && validPostal && validPass && validPassConf) {
    // Clear custom validation states
    [
      emailInput,
      countryInput,
      postalCodeInput,
      passwordInput,
      passwordConfirmInput,
    ].forEach((input) => {
      input.setCustomValidity('');
    });

    resultMessage.classList.remove('invalid');
    resultMessage.classList.add('valid');
    resultMessage.textContent =
      'High five! 🙌 Your form is successfully submitted.';
  } else {
    resultMessage.classList.remove('valid');
    resultMessage.classList.add('invalid');
    resultMessage.textContent =
      'Please fix the errors in the form before submitting.';
  }
});
