<?php
// ================================================
//  admin/doctor-status.php
//  Admin approves or rejects a doctor
//  POST: { doctor_id, status, admin_id }
//  status must be 'Approved' or 'Rejected'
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

$doctor_id = intval($data['doctor_id'] ?? 0);
$status    = trim($data['status']    ?? '');
$admin_id  = intval($data['admin_id']  ?? 0);

// Validate
if ($doctor_id <= 0) {
    echo json_encode(['success' => false, 'message' => 'Invalid doctor ID.']);
    exit();
}
if (!in_array($status, ['Approved', 'Rejected'])) {
    echo json_encode(['success' => false, 'message' => 'Status must be Approved or Rejected.']);
    exit();
}
if ($admin_id <= 0) {
    echo json_encode(['success' => false, 'message' => 'Invalid admin ID.']);
    exit();
}

// Check admin exists
$stmt = $conn->prepare("SELECT admin_id FROM admin WHERE admin_id = ?");
$stmt->bind_param('i', $admin_id);
$stmt->execute();
$stmt->store_result();
if ($stmt->num_rows === 0) {
    echo json_encode(['success' => false, 'message' => 'Admin not found.']);
    $stmt->close();
    exit();
}
$stmt->close();

// Check doctor exists
$stmt = $conn->prepare("SELECT doctor_id, name FROM doctor WHERE doctor_id = ?");
$stmt->bind_param('i', $doctor_id);
$stmt->execute();
$result = $stmt->get_result();
$doctor = $result->fetch_assoc();
$stmt->close();

if (!$doctor) {
    echo json_encode(['success' => false, 'message' => 'Doctor not found.']);
    exit();
}

// Update status
$stmt = $conn->prepare("
    UPDATE doctor
    SET status = ?, approved_by_admin = ?
    WHERE doctor_id = ?
");
$stmt->bind_param('sii', $status, $admin_id, $doctor_id);

if ($stmt->execute()) {
    echo json_encode([
        'success' => true,
        'message' => 'Dr. ' . $doctor['name'] . ' has been ' . $status . '.'
    ]);
} else {
    echo json_encode(['success' => false, 'message' => 'Failed to update doctor status.']);
}

$stmt->close();
$conn->close();
?>
