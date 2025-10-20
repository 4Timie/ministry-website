document.getElementById('create-admin-button').addEventListener('click', function () {
  const firstname = document.getElementById('firstname').value;
  const lastname = document.getElementById('lastname').value;
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const churchlocation = document.getElementById('churchlocation').value;
  const state = document.getElementById('state').value;

  if (password.length !== 10) {
    alert('Password must be at least 10 characters long.');
    event.preventDefault(); //stops action
    return;
  }

  if (!username || !password || !firstname || !lastname || !churchlocation || !state) {
    alert('Please fill in all fields!');
    return;

    // else {
    //     alert("Login successful")
    // }
  }

  if (username || password || firstname || lastname || churchlocation || state) {
    alert("Admin successfully created!");
    return;
  }

  // Simulate login logic
  // console.log('Logging in with:', username, password);
});