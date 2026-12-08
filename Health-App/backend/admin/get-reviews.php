<?php
header('Content-Type: application/json');
require_once __DIR__ . '/../config/db.php';

$stmt = $conn->query("
    SELECT r.review_id, r.rating, r.comment, r.created_at,
           p.name AS patient_name,
           d.name AS doctor_name, d.doctor_id,
           s.name AS specialty
    FROM doctor_review r
    JOIN patient p ON r.patient_id = p.patient_id
    JOIN doctor d ON r.doctor_id = d.doctor_id
    LEFT JOIN specialty s ON d.specialty_id = s.specialty_id
    ORDER BY r.created_at DESC
");
$reviews = $stmt->fetch_all(MYSQLI_ASSOC);

echo json_encode(['success' => true, 'reviews' => $reviews]);
$conn->close();
?>