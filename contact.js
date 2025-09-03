document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault(); // stop reload

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const date = new Date().toLocaleString();

  if (!name || !email || !message ) {
    alert("⚠️ Please fill in all fields.");
    return;
  }

  const newContact = { name, email, message,date };

  // get old data + push new
  let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
  contacts.push(newContact);
  localStorage.setItem("contacts", JSON.stringify(contacts));

  alert("✅ Thank you! Your message has been sent.");
  this.reset();
});
