<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

require_once __DIR__ . '/../config/db.php';

$doctor_id = intval($_GET['id'] ?? 0);

if ($doctor_id <= 0) {
    echo json_encode(['success' => false, 'message' => 'Invalid doctor ID.']);
    exit();
}

$stmt = $conn->prepare("
    SELECT
        d.doctor_id,
        d.name,
        d.email,
        d.phone,
        d.consultation_price,
        d.bio,
        d.photo,
        d.availability_hours,
        d.experience_years,
        s.name    AS specialty,
        c.name    AS clinic,
        c.address AS clinic_address,
        c.area    AS clinic_area,
        c.phone   AS clinic_phone,
        ROUND(AVG(r.rating), 1) AS avg_rating,
        COUNT(r.review_id)      AS total_reviews
    FROM doctor d
    LEFT JOIN specialty     s ON d.specialty_id = s.specialty_id
    LEFT JOIN clinic        c ON d.clinic_id    = c.clinic_id
    LEFT JOIN doctor_review r ON d.doctor_id    = r.doctor_id
    WHERE d.doctor_id = ? AND d.status = 'Approved'
    GROUP BY d.doctor_id
");

$stmt->bind_param('i', $doctor_id);
$stmt->execute();
$doctor = $stmt->get_result()->fetch_assoc();
$stmt->close();

if (!$doctor) {
    echo json_encode(['success' => false, 'message' => 'Doctor not found.']);
    exit();
}

$stmt2 = $conn->prepare("
    SELECT r.review_id, r.rating, r.comment, r.created_at, p.name AS patient_name
    FROM doctor_review r
    JOIN patient p ON r.patient_id = p.patient_id
    WHERE r.doctor_id = ?
    ORDER BY r.created_at DESC
");
$stmt2->bind_param('i', $doctor_id);
$stmt2->execute();
$reviews = $stmt2->get_result()->fetch_all(MYSQLI_ASSOC);
$stmt2->close();

$doctor['reviews'] = $reviews;

echo json_encode(['success' => true, 'doctor' => $doctor]);
$conn->close();
?>