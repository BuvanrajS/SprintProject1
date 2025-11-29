<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html>
<head>
    <title>Employee Management</title>
    <link rel="stylesheet" href="/css/style.css">
</head>

<body>

<h2>Employee Management</h2>

<div>
    <input type="text" id="name" placeholder="Name">
    <input type="text" id="role" placeholder="Role">
    <input type="text" id="email" placeholder="Email">
    <input type="text" id="phone" placeholder="Phone">
    <input type="number" id="salary" placeholder="Salary">
    <button onclick="addEmployee()">Add Employee</button>
</div>

<hr>

<ul id="employeeList"></ul>

<script src="/js/employee.js"></script>

</body>
</html>
