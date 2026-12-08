<?php
session_start();
header('Content-Type: application/json');

require_once __DIR__ . '/../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request method.']);
    exit();
}

$data        = json_decode(file_get_contents('php://input'), true);
$name        = trim($data['full_name']          ?? '');
$phone       = trim($data['phone']              ?? '');
$specialty   = trim($data['specialty']          ?? '');
$clinic_name = trim($data['clinic_name']        ?? '');
$clinic_area = trim($data['clinic_area']        ?? '');
$experience  = intval($data['experience_years'] ?? 0);
$price       = floatval($data['consultation_price'] ?? 0);
$languages   = trim($data['languages']          ?? '');
$bio         = trim($data['bio']                ?? '');
$email       = trim($data['email']              ?? '');
$password    = trim($data['password']           ?? '');

$errors = [];
if (empty($name))                               $errors[] = 'Full name is required.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Invalid email address.';
if (empty($phone))                              $errors[] = 'Phone number is required.';
if (empty($specialty))                          $errors[] = 'Please select a specialty.';
if (strlen($password) < 8)                      $errors[] = 'Password must be at least 8 characters.';

if (!empty($errors)) {
    echo json_encode(['success' => false, 'message' => implode(' ', $errors)]);
    exit();
}

$stmt = $conn->prepare("SELECT doctor_id FROM doctor WHERE email = ?");
$stmt->bind_param('s', $email);
$stmt->execute();
$stmt->store_result();
if ($stmt->num_rows > 0) {
    echo json_encode(['success' => false, 'message' => 'This email is already registered.']);
    $stmt->close(); exit();
}
$stmt->close();

$stmt = $conn->prepare("SELECT specialty_id FROM specialty WHERE name = ?");
$stmt->bind_param('s', $specialty);
$stmt->execute();
$result = $stmt->get_result();
if ($row = $result->fetch_assoc()) {
    $specialty_id = $row['specialty_id'];
} else {
    $stmt2 = $conn->prepare("INSERT INTO specialty (name) VALUES (?)");
    $stmt2->bind_param('s', $specialty);
    $stmt2->execute();
    $specialty_id = $stmt2->insert_id;
    $stmt2->close();
}
$stmt->close();

$clinic_id = null;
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
}

$hashed = password_hash($password, PASSWORD_BCRYPT);

$stmt = $conn->prepare("INSERT INTO doctor (name, email, phone, password, specialty_id, clinic_id, consultation_price, experience_years, languages, bio, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending')");
$stmt->bind_param('ssssiidiss', $name, $email, $phone, $hashed, $specialty_id, $clinic_id, $price, $experience, $languages, $bio);

if ($stmt->execute()) {
    echo json_encode(['success' => true, 'message' => 'Account created! Waiting for admin approval.', 'redirect' => '/Health-App/html/login.html']);
} else {
    echo json_encode(['success' => false, 'message' => 'Registration failed. Please try again.']);
}
$stmt->close();
$conn->close();
?>