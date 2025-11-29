const API = "/employees";

async function loadEmployees() {
    const res = await fetch(API);
    const data = await res.json();

    const list = document.getElementById("employeeList");
    list.innerHTML = "";

    data.forEach(e => {
        list.innerHTML += `
            <li>
                ${e.name} - ${e.role} - ${e.email} - ${e.phone} - ₹${e.salary}
                <button onclick="deleteEmployee(${e.id})">Delete</button>
                <button onclick="editEmployee(${e.id})">Edit</button>
            </li>
        `;
    });
}

async function addEmployee() {
    const emp = {
        name: document.getElementById("name").value,
        role: document.getElementById("role").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        salary: parseFloat(document.getElementById("salary").value)
    };

    await fetch(API, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(emp)
    });

    loadEmployees();
}

async function deleteEmployee(id) {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    loadEmployees();
}

async function editEmployee(id) {
    const name = prompt("Enter new name:");
    const role = prompt("Enter new role:");
    const email = prompt("Enter new email:");
    const phone = prompt("Enter new phone:");
    const salary = prompt("Enter new salary:");

    const updated = { name, role, email, phone, salary: parseFloat(salary) };

    await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(updated)
    });

    loadEmployees();
}

window.onload = loadEmployees;
