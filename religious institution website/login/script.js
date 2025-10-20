document.getElementById('login-submit').addEventListener('click', function () {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  if (!username || !password) {
    alert('Please enter both username and password.');
    return;

    // else {
    //     alert("Login successful")
    // }
  }

  if (username || password) {
    alert("Login successful");
    return;
  }

  // Simulate login logic
  // console.log('Logging in with:', username, password);
});
