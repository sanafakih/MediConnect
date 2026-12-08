<?php
// ================================================
//  reviews/submit.php
//  Patient submits a review for a doctor
//  POST: { patient_id, doctor_id, rating, comment }
// ================================================

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');

require_once __DIR__ . '/../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request method.']);
    exit();
}

$data = json_decode(file_get_contents('php://input'), true);

$patient_id = intval($data['patient_id'] ?? 0);
$doctor_id  = intval($data['doctor_id']  ?? 0);
$rating     = intval($data['rating']     ?? 0);
$comment    = trim($data['comment']      ?? '');

// Validate
if ($patient_id <= 0 || $doctor_id <= 0) {
    echo json_encode(['success' => false, 'message' => 'Invalid patient or doctor ID.']);
    exit();
}
if ($rating < 1 || $rating > 5) {
    echo json_encode(['success' => false, 'message' => 'Rating must be between 1 and 5.']);
    exit();
}

// Check patient exists
$stmt = $conn->prepare("SELECT patient_id FROM patient WHERE patient_id = ?");
$stmt->bind_param('i', $patient_id);
$stmt->execute();
$stmt->store_result();
if ($stmt->num_rows === 0) {
    echo json_encode(['success' => false, 'message' => 'Patient not found.']);
    $stmt->close();
    exit();
}
$stmt->close();

// Check doctor exists and is approved
$stmt = $conn->prepare("SELECT doctor_id FROM doctor WHERE doctor_id = ? AND status = 'Approved'");
$stmt->bind_param('i', $doctor_id);
$stmt->execute();
$stmt->store_result();
if ($stmt->num_rows === 0) {
    echo json_encode(['success' => false, 'message' => 'Doctor not found or not approved.']);
    $stmt->close();
    exit();
}
$stmt->close();

// Check if patient already reviewed this doctor
$stmt = $conn->prepare("SELECT review_id FROM doctor_review WHERE patient_id = ? AND doctor_id = ?");
$stmt->bind_param('ii', $patient_id, $doctor_id);
$stmt->execute();
$stmt->store_result();
if ($stmt->num_rows > 0) {
    echo json_encode(['success' => false, 'message' => 'You have already reviewed this doctor.']);
    $stmt->close();
    exit();
}
$stmt->close();

// Insert review
$stmt = $conn->prepare("
    INSERT INTO doctor_review (patient_id, doctor_id, rating, comment)
    VALUES (?, ?, ?, ?)
");
$stmt->bind_param('iiis', $patient_id, $doctor_id, $rating, $comment);

if ($stmt->execute()) {
    echo json_encode(['success' => true, 'message' => 'Review submitted successfully.']);
} else {
    echo json_encode(['success' => false, 'message' => 'Failed to submit review.']);
}

$stmt->close();
$conn->close();
?>
