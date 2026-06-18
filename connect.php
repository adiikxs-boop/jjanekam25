<?php

$name = $_POST['name'];
$phone = $_POST['phone'];

$conn = new mysqli("localhost", "USER", "PASSWORD", "DATABASE");

if ($conn->connect_error) {
    die("Қате");
}

$sql = "INSERT INTO orders (customer_name, phone)
        VALUES ('$name', '$phone')";

$conn->query($sql);

header("Location: success.html");
exit;
?>