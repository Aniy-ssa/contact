const form = document.getElementById("contact-form");
const table = document.getElementById("main-table");
const search = document.getElementById("search");
const popup = document.getElementById("popup");
const defaultImg = "https://via.placeholder.com/40";

let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
renderTable();

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const firstName = document.getElementById("first-name").value.trim();
  const lastName = document.getElementById("last-name").value.trim();
  const email = document.getElementById("email").value.trim();
  const mobile = document.getElementById("mobile").value.trim();
  const telephone = document.getElementById("telephone").value.trim();
  const photoInput = document.getElementById("photo");
  const photo = photoInput.files[0];
  const favourite = document.getElementById("favourite").checked;
  const editingIndex = document.getElementById("editingIndex").value;

  const reader = new FileReader();
  reader.onloadend = function () {
    let imgSrc;
    if (photo) {
      imgSrc = reader.result;
    } else if (editingIndex !== "") {
      imgSrc = contacts[editingIndex].imgSrc;
    } else {
      imgSrc = defaultImg;
    }

    const contactData = { imgSrc, firstName, lastName, email, mobile, telephone, favourite };

    if (editingIndex !== "") {
      contacts[editingIndex] = contactData;
      showPopup("Edited successfully!");
    } else {
      contacts.push(contactData);
      showPopup("Saved successfully!");
    }

    localStorage.setItem("contacts", JSON.stringify(contacts));
    form.reset();
    photoInput.value = "";  
    document.getElementById("editingIndex").value = "";
    renderTable();
  };

  if (photo) {
    reader.readAsDataURL(photo);
  } else {
    reader.onloadend();
  }
});

function renderTable() {
  table.innerHTML = "";
  contacts.forEach((contact, index) => {
    const row = table.insertRow();
    row.insertCell().innerHTML = `<img src="${contact.imgSrc}" alt="Profile" />`;
    row.insertCell().textContent = contact.firstName;
    row.insertCell().textContent = contact.lastName;
    row.insertCell().textContent = contact.email;
    row.insertCell().textContent = contact.mobile;
    row.insertCell().textContent = contact.telephone;
    row.insertCell().textContent = contact.favourite ? "Yes" : "No";

    const actionsCell = row.insertCell();
    actionsCell.classList.add("action-icons");
    actionsCell.innerHTML = `
      <span title="Edit" onclick="editRow(${index})">✏️</span>
      <span title="Delete" onclick="deleteRow(${index})">🗑️</span>
    `;
  });
}

function editRow(index) {
  const contact = contacts[index];
  document.getElementById("first-name").value = contact.firstName;
  document.getElementById("last-name").value = contact.lastName;
  document.getElementById("email").value = contact.email;
  document.getElementById("mobile").value = contact.mobile;
  document.getElementById("telephone").value = contact.telephone;
  document.getElementById("favourite").checked = contact.favourite;
  document.getElementById("editingIndex").value = index;
  document.getElementById("photo").value = "";
}

function deleteRow(index) {
  if (confirm("Are you sure you want to delete this contact?")) {
    contacts.splice(index, 1);
    localStorage.setItem("contacts", JSON.stringify(contacts));
    renderTable();
    showPopup("Deleted successfully!");
  }
}

function showPopup(message) {
  popup.textContent = message;
  popup.style.display = "block";
  setTimeout(() => (popup.style.display = "none"), 2000);
}

search.addEventListener("input", function () {
  const term = search.value.toLowerCase();
  const rows = table.getElementsByTagName("tr");
  Array.from(rows).forEach((row) => {
    const first = row.cells[1]?.textContent.toLowerCase();
    const last = row.cells[2]?.textContent.toLowerCase();
    if (first?.includes(term) || last?.includes(term)) {
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  }); 
});
