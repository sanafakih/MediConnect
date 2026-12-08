<?php
header('Content-Type: application/json');
require_once __DIR__ . '/../config/db.php';

$stats = [];

$r = $conn->query("SELECT COUNT(*) as total FROM patient");
$stats['total_patients'] = $r->fetch_assoc()['total'];

$r = $conn->query("SELECT COUNT(*) as total FROM doctor WHERE status='Approved'");
$stats['approved_doctors'] = $r->fetch_assoc()['total'];

$r = $conn->query("SELECT COUNT(*) as total FROM doctor WHERE status='Pending'");
$stats['pending_doctors'] = $r->fetch_assoc()['total'];

$r = $conn->query("SELECT COUNT(*) as total FROM doctor");
$stats['total_doctors'] = $r->fetch_assoc()['total'];

$r = $conn->query("SELECT COUNT(*) as total FROM doctor_review");
$stats['total_reviews'] = $r->fetch_assoc()['total'];

$r = $conn->query("SELECT ROUND(AVG(rating),1) as avg FROM doctor_review");
$stats['avg_rating'] = $r->fetch_assoc()['avg'] ?? 0;

$r = $conn->query("SELECT COUNT(*) as total FROM specialty");
$stats['total_specialties'] = $r->fetch_assoc()['total'];

$r = $conn->query("SELECT COUNT(*) as total FROM clinic");
$stats['total_clinics'] = $r->fetch_assoc()['total'];

echo json_encode(['success' => true, 'stats' => $stats]);
$conn->close();
?>