<?php
header('Content-Type: application/json');
require_once __DIR__ . '/../config/db.php';

$r = $conn->query("SELECT COUNT(*) as total FROM patient");
$total = $r->fetch_assoc()['total'];

$r = $conn->query("SELECT COUNT(*) as cnt FROM patient WHERE gender='Male'");
$male = $r->fetch_assoc()['cnt'];

$r = $conn->query("SELECT COUNT(*) as cnt FROM patient WHERE gender='Female'");
$female = $r->fetch_assoc()['cnt'];

$r = $conn->query("SELECT COUNT(*) as cnt FROM patient WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)");
$newWeek = $r->fetch_assoc()['cnt'];

$r = $conn->query("SELECT COUNT(*) as cnt FROM patient WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)");
$newMonth = $r->fetch_assoc()['cnt'];

$r = $conn->query("SELECT COUNT(DISTINCT blood_type) as cnt FROM patient WHERE blood_type IS NOT NULL");
$bloodTypes = $r->fetch_assoc()['cnt'];

$r = $conn->query("SELECT blood_type, COUNT(*) as cnt FROM patient WHERE blood_type IS NOT NULL GROUP BY blood_type ORDER BY cnt DESC");
$bloodDist = $r->fetch_all(MYSQLI_ASSOC);

$r = $conn->query("SELECT gender, COUNT(*) as cnt FROM patient GROUP BY gender ORDER BY cnt DESC");
$genderDist = $r->fetch_all(MYSQLI_ASSOC);

echo json_encode(['success' => true, 'stats' => [
    'total' => intval($total),
    'male' => intval($male),
    'female' => intval($female),
    'new_week' => intval($newWeek),
    'new_month' => intval($newMonth),
    'blood_types' => $bloodDist,
    'gender_dist' => $genderDist
]]);
$conn->close();
?>