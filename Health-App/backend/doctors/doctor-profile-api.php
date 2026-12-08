<?php
session_start();
header('Content-Type: application/json');
require_once __DIR__ . '/../config/db.php';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $id = intval($_GET['id'] ?? 0);
    if ($id <= 0) {
        echo json_encode(['success' => false, 'message' => 'Doctor ID required.']);
        exit();
    }

    $stmt = $conn->prepare("
        SELECT d.doctor_id, d.name, d.email, d.phone, d.consultation_price,
               d.experience_years, d.bio, d.photo, d.availability_hours, d.status, d.created_at,
               s.name AS specialty,
               c.name AS clinic, c.address AS clinic_address, c.area AS clinic_area
        FROM doctor d
        LEFT JOIN specialty s ON d.specialty_id = s.specialty_id
        LEFT JOIN clinic c ON d.clinic_id = c.clinic_id
        WHERE d.doctor_id = ?
    ");
    $stmt->bind_param('i', $id);
    $stmt->execute();
    $doctor = $stmt->get_result()->fetch_assoc();
    $stmt->close();

    if (!$doctor) {
        echo json_encode(['success' => false, 'message' => 'Doctor not found.']);
        exit();
    }

    $stmt = $conn->prepare("
        SELECT dr.review_id, dr.rating, dr.comment, dr.created_at,
               p.name AS patient_name
        FROM doctor_review dr
        JOIN patient p ON dr.patient_id = p.patient_id
        WHERE dr.doctor_id = ?
        ORDER BY dr.created_at DESC
    ");
    $stmt->bind_param('i', $id);
    $stmt->execute();
    $reviews = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
    $stmt->close();

    $stmt = $conn->prepare("SELECT AVG(rating) as avg_rating, COUNT(*) as total_reviews FROM doctor_review WHERE doctor_id = ?");
    $stmt->bind_param('i', $id);
    $stmt->execute();
    $stats = $stmt->get_result()->fetch_assoc();
    $stmt->close();

    $doctor['avg_rating'] = round($stats['avg_rating'] ?? 0, 1);
    $doctor['total_reviews'] = intval($stats['total_reviews'] ?? 0);
    $doctor['reviews'] = $reviews;

    echo json_encode(['success' => true, 'doctor' => $doctor]);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    $id = intval($data['doctor_id'] ?? 0);

    if ($id <= 0) {
        echo json_encode(['success' => false, 'message' => 'Doctor ID required.']);
        exit();
    }

    $phone = trim($data['phone'] ?? '');
    $price = floatval($data['consultation_price'] ?? 0);
    $bio = trim($data['bio'] ?? '');
    $photo = $data['photo'] ?? null;
    $availability = isset($data['availability_hours']) ? json_encode($data['availability_hours']) : null;
    $clinic_name = trim($data['clinic_name'] ?? '');
    $clinic_area = trim($data['clinic_area'] ?? '');

    if (!empty($clinic_name)) {
        $stmt = $conn->prepare("SELECT clinic_id FROM clinic WHERE name = ?");
        $stmt->bind_param('s', $clinic_name);
        $stmt->execute();
        $result = $stmt->get_result();
        if ($row = $result->fetch_assoc()) {
            $clinic_id = $row['clinic_id'];
        } else {
            $stmt2 = $conn->prepare("INSERT INTO clinic (name, area, address) VALUES (?, ?, ?)");
            $stmt2->bind_param('sss', $clinic_name, $clinic_area, $clinic_area);
            $stmt2->execute();
            $clinic_id = $stmt2->insert_id;
            $stmt2->close();
        }
        $stmt->close();

        $stmt = $conn->prepare("UPDATE doctor SET phone=?, consultation_price=?, bio=?, photo=?, availability_hours=?, clinic_id=? WHERE doctor_id=?");
        $stmt->bind_param('sdsssii', $phone, $price, $bio, $photo, $availability, $clinic_id, $id);
    } else {
        $stmt = $conn->prepare("UPDATE doctor SET phone=?, consultation_price=?, bio=?, photo=?, availability_hours=? WHERE doctor_id=?");
        $stmt->bind_param('sdsssi', $phone, $price, $bio, $photo, $availability, $id);
    }

    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Profile updated!']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Update failed: ' . $stmt->error]);
    }
    $stmt->close();
    exit();
}

echo json_encode(['success' => false, 'message' => 'Invalid request method.']);
$conn->close();
?>
