<?php
// ================================================
//  reviews/get.php
//  Fetch all reviews for a specific doctor
//  GET param: ?doctor_id=DOCTOR_ID
// ================================================

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

require_once __DIR__ . '/../config/db.php';

$doctor_id = intval($_GET['doctor_id'] ?? 0);

if ($doctor_id <= 0) {
    echo json_encode(['success' => false, 'message' => 'Invalid doctor ID.']);
    exit();
}

$stmt = $conn->prepare("
    SELECT
        r.review_id,
        r.rating,
        r.comment,
        r.created_at,
        p.name AS patient_name
    FROM doctor_review r
    JOIN patient p ON r.patient_id = p.patient_id
    WHERE r.doctor_id = ?
    ORDER BY r.created_at DESC
");

$stmt->bind_param('i', $doctor_id);
$stmt->execute();
$result = $stmt->get_result();

$reviews = [];
while ($row = $result->fetch_assoc()) {
    $reviews[] = $row;
}
$stmt->close();

// Also return summary stats
$stmt2 = $conn->prepare("
    SELECT
        ROUND(AVG(rating), 1) AS avg_rating,
        COUNT(*)              AS total_reviews
    FROM doctor_review
    WHERE doctor_id = ?
");
$stmt2->bind_param('i', $doctor_id);
$stmt2->execute();
$stats = $stmt2->get_result()->fetch_assoc();
$stmt2->close();

echo json_encode([
    'success'       => true,
    'reviews'       => $reviews,
    'avg_rating'    => $stats['avg_rating'] ?? 0,
    'total_reviews' => $stats['total_reviews'] ?? 0
]);

$conn->close();
?>
