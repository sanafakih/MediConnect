<?php
// ================================================
//  admin/get-doctors.php
//  Returns all doctors for admin panel
//  Optional GET param: ?status=Pending|Approved|Rejected
// ================================================

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

require_once __DIR__ . '/../config/db.php';

$status = trim($_GET['status'] ?? '');
$allowed = ['Pending', 'Approved', 'Rejected'];

$where = '';
$params = [];
$types  = '';

if ($status && in_array($status, $allowed)) {
    $where    = 'WHERE d.status = ?';
    $params[] = $status;
    $types    = 's';
}

$sql = "
    SELECT
        d.doctor_id,
        d.name,
        d.email,
        d.phone,
        d.consultation_price,
        d.status,
        d.created_at,
        s.name    AS specialty,
        c.name    AS clinic,
        c.address AS clinic_address,
        ROUND(AVG(r.rating), 1) AS avg_rating,
        COUNT(r.review_id)      AS total_reviews
    FROM doctor d
    LEFT JOIN specialty     s ON d.specialty_id = s.specialty_id
    LEFT JOIN clinic        c ON d.clinic_id    = c.clinic_id
    LEFT JOIN doctor_review r ON d.doctor_id    = r.doctor_id
    $where
    GROUP BY d.doctor_id
    ORDER BY d.created_at DESC
";

if ($params) {
    $stmt = $conn->prepare($sql);
    $stmt->bind_param($types, ...$params);
    $stmt->execute();
    $result = $stmt->get_result();
    $stmt->close();
} else {
    $result = $conn->query($sql);
}

if (!$result) {
    echo json_encode(['success' => false, 'message' => 'Query failed: ' . $conn->error]);
    exit();
}

$doctors = [];
while ($row = $result->fetch_assoc()) {
    $doctors[] = $row;
}

// Return counts per status for tab badges
$counts_result = $conn->query("
    SELECT status, COUNT(*) AS cnt
    FROM doctor
    GROUP BY status
");
$counts = ['Pending' => 0, 'Approved' => 0, 'Rejected' => 0];
while ($row = $counts_result->fetch_assoc()) {
    $counts[$row['status']] = (int)$row['cnt'];
}

echo json_encode([
    'success' => true,
    'doctors' => $doctors,
    'counts'  => $counts
]);

$conn->close();
?>
