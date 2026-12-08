<?php
// ================================================
//  doctors/list.php
//  Returns all approved doctors with specialty,
//  clinic, and average rating
// ================================================

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

require_once __DIR__ . '/../config/db.php';

$sql = "
    SELECT
        d.doctor_id,
        d.name,
        d.email,
        d.phone,
        d.consultation_price,
        s.name            AS specialty,
        c.name            AS clinic,
        c.address         AS clinic_address,
        ROUND(AVG(r.rating), 1)  AS avg_rating,
        COUNT(r.review_id)       AS total_reviews
    FROM doctor d
    LEFT JOIN specialty     s ON d.specialty_id = s.specialty_id
    LEFT JOIN clinic        c ON d.clinic_id    = c.clinic_id
    LEFT JOIN doctor_review r ON d.doctor_id    = r.doctor_id
    WHERE d.status = 'Approved'
    GROUP BY d.doctor_id
    ORDER BY avg_rating DESC
";

$result = $conn->query($sql);

if (!$result) {
    echo json_encode(['success' => false, 'message' => 'Query failed: ' . $conn->error]);
    exit();
}

$doctors = [];
while ($row = $result->fetch_assoc()) {
    $doctors[] = $row;
}

echo json_encode(['success' => true, 'doctors' => $doctors]);

$conn->close();
?>
