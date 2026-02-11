function validateForm() {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const mobile = document.getElementById('mobile').value.trim();

  if (!name) {
    alert('Please enter your name.');
    document.getElementById('name').focus();
    return false;
  }
  if (!/^[A-Za-z\s]+$/.test(name)) {
    alert('Name can contain only letters and spaces.');
    document.getElementById('name').focus();
    return false;
  }

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRe.test(email)) {
    alert('Please enter a valid email address.');
    document.getElementById('email').focus();
    return false;
  }

  const passRe = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  if (!passRe.test(password)) {
    alert('Password must be at least 8 characters and include uppercase, lowercase, and a number.');
    document.getElementById('password').focus();
    return false;
  }

  const mobileRe = /^\d{10}$/;
  if (!mobileRe.test(mobile)) {
    alert('Please enter a valid 10-digit mobile number.');
    document.getElementById('mobile').focus();
    return false;
  }

  alert('Form submitted successfully.');
  return true;
}
