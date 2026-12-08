<?php
header('Content-Type: application/json');
require_once __DIR__ . '/../config/db.php';

$stmt = $conn->query("
    SELECT t.test_id, t.test_name, t.normal_min, t.normal_max, t.unit, t.specialty_id, s.name AS specialty
    FROM test_result_reference t
    LEFT JOIN specialty s ON t.specialty_id = s.specialty_id
    ORDER BY t.test_name
");
$tests = $stmt->fetch_all(MYSQLI_ASSOC);

echo json_encode(['success' => true, 'tests' => $tests]);
$conn->close();
?>