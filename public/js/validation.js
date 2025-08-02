function validateUserForm() {
  const email = document.getElementById("email").value;
  const mobile = document.getElementById("mobile").value;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const mobileRegex = /^[0-9]{10}$/;

  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address.");
    return false;
  }

  if (!mobileRegex.test(mobile)) {
    alert("Mobile number must be exactly 10 digits.");
    return false;
  }

  return true;
}
