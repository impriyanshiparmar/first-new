<?php

$user = $_GET['user'];

if ($user == "admin") {
    echo "✅ Valid User";
} else {
    echo "❌ Invalid User";
}

?>