// SIGNUP FUNCTION
async function signup(role) {
  const hospitalDropdown = document.getElementById("hospital");
  const ngoInput = document.getElementById("ngoName");

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  let facility = "";

  // ✅ Decide based on role
  if (role === "ngo") {
    facility = ngoInput?.value.trim();
  } else {
    facility = hospitalDropdown?.value;
  }

  // ✅ Validation
  if (!email || !password || !facility) {
    alert("Fill all required fields");
    return;
  }

  // ✅ Insert into DB
  const { error } = await supabaseClient
    .from('users')
    .insert([{
      id: crypto.randomUUID(),
      hospital_name: facility,
      email: email,
      password: password,
      role: role
    }]);

  if (error) {
    alert("Signup failed: " + error.message);
  } else {
    alert("Signup successful! Now login.");
  }
}
async function login(role) {
  const email = document.getElementById("email").value.trim().toLowerCase();
  const password = document.getElementById("password").value.trim();

  const { data, error } = await supabaseClient
    .from('users')
    .select('*')
    .eq('email', email)
    .eq('password', password)
    .maybeSingle();

  if (error || !data) {
    alert("Invalid credentials");
    return;
  }

  // ✅ Check role separately
  if (data.role !== role) {
    alert("Wrong role selected");
    return;
  }

  localStorage.setItem("user", JSON.stringify(data));
  window.location.href = role + "-dashboard.html";
}