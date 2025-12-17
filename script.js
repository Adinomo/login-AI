const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxG1OMUW_XfBRNwZIyqiSVfO1fWQaBCGRAOX-udL89oMldHhv_O8ECH743CQSeiy5f-/exec";

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value,
  };

  fetch(SCRIPT_URL, {
    method: "POST",
    body: JSON.stringify(data),
  })
    .then(() => {
      alert("Data berhasil dikirim dan disimpan otomatis!");
      e.target.reset();
    })
    .catch(() => {
      alert("Terjadi error");
    });
});
