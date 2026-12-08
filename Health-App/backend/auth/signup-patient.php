<?php
session_start();
header('Content-Type: application/json');

require_once __DIR__ . '/../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request method.']);
    exit();
}

$data     = json_decode(file_get_contents('php://input'), true);
$name     = trim($data['full_name']     ?? '');
$phone    = trim($data['phone']         ?? '');
$dob      = trim($data['date_of_birth'] ?? '');
$gender   = trim($data['gender']        ?? '');
$blood    = trim($data['blood_type']    ?? '');
$email    = trim($data['email']         ?? '');
$password = trim($data['password']      ?? '');

$errors = [];
if (empty($name))                                             $errors[] = 'Full name is required.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL))               $errors[] = 'Invalid email address.';
if (strlen($password) < 8)                                    $errors[] = 'Password must be at least 8 characters.';
if (!in_array(strtolower($gender), ['male','female','other'])) $errors[] = 'Please select a valid gender.';

if (!empty($errors)) {
    echo json_encode(['success' => false, 'message' => implode(' ', $errors)]);
    exit();
}

$gender = ucfirst(strtolower($gender));

$stmt = $conn->prepare("SELECT patient_id FROM patient WHERE email = ?");
$stmt->bind_param('s', $email);
$stmt->execute();
$stmt->store_result();
if ($stmt->num_rows > 0) {
    echo json_encode(['success' => false, 'message' => 'This email is already registered.']);
    $stmt->close(); exit();
}
$stmt->close();

$hashed   = password_hash($password, PASSWORD_BCRYPT);
$dobVal   = !empty($dob)   ? $dob   : null;
$bloodVal = !empty($blood) ? $blood : null;
$phoneVal = !empty($phone) ? $phone : null;

$stmt = $conn->prepare("INSERT INTO patient (name, email, password, phone, date_of_birth, gender, blood_type) VALUES (?, ?, ?, ?, ?, ?, ?)");
$stmt->bind_param('sssssss', $name, $email, $hashed, $phoneVal, $dobVal, $gender, $bloodVal);

if ($stmt->execute()) {
    $patient_id = $stmt->insert_id;
    $_SESSION['user_id']   = $patient_id;
    $_SESSION['user_name'] = $name;
    $_SESSION['user_role'] = 'patient';
    echo json_encode([
        'success'  => true,
        'message'  => 'Account created!',
        'redirect' => '/Health-App/html/patient-dashboard.html',
        'session'  => [
            'id'   => $patient_id,
            'name' => $name,
            'role' => 'patient'
        ]
    ]);
} else {
    echo json_encode(['success' => false, 'message' => 'Registration failed. Please try again.']);
}
$stmt->close();
$conn->close();
?>