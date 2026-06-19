function register() {

  const fname = document.getElementById("firstName").value.trim();
  const lname = document.getElementById("lastName").value.trim();
  const dob = document.getElementById("dob").value;
  const email = document.getElementById("email").value.trim();
  const address = document.getElementById("address").value.trim();
  const contact = document.getElementById("contact").value.trim();

  const errorDiv = document.getElementById("errorMsg");
  const ackDiv = document.getElementById("acknowledgment");

  errorDiv.innerHTML = "";
  ackDiv.innerHTML = "";

  // ✅ 1. Mandatory fields
  if (!fname || !lname || !dob || !email || !address || !contact) {
    errorDiv.innerHTML = "All fields are mandatory";
    return;
  }

  // ✅ 2. DOB validation (> 1/1/1924)
  const minDate = new Date("1924-01-01");
  const selectedDate = new Date(dob);

  if (selectedDate <= minDate) {
    errorDiv.innerHTML = "Choose a date greater than 1/1/1924";
    return;
  }

  // ✅ 3. Contact validation (10 digits)
  if (!/^[0-9]{10}$/.test(contact)) {
    errorDiv.innerHTML = "Enter a valid contact number";
    return;
  }

  // ✅ 4. Email validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    errorDiv.innerHTML = "Enter a valid mail id";
    return;
  }

  // ✅ Generate Passenger ID
  const passengerId = Math.floor(10000 + Math.random() * 90000);

  // ✅ Password formula
  const password = fname.substring(0, 4) + "@123";

  // ✅ Acknowledgment Screen
  ackDiv.innerHTML = `
    <div class="ack-box">
      <p class="success">Passenger Registration is successful.</p>
      <p><b>Passenger ID:</b> ${passengerId}</p>
      <p><b>Password:</b> ${password}</p>
    </div>
  `;
}

// ✅ Reset with confirmation
function resetForm() {
  const confirmReset = confirm("Is it Okay to reset the fields");

  if (confirmReset) {
    document.getElementById("regForm").reset();
    document.getElementById("errorMsg").innerHTML = "";
    document.getElementById("acknowledgment").innerHTML = "";
  }
}
