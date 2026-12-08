<?php
session_start();
header('Content-Type: application/json');

require_once __DIR__ . '/../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request method.']);
    exit();
}

$data     = json_decode(file_get_contents('php://input'), true);
$email    = trim($data['email']    ?? '');
$password = trim($data['password'] ?? '');
$role     = trim($data['role']     ?? 'patient');

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'message' => 'Please enter a valid email.']);
    exit();
}
if (empty($password)) {
    echo json_encode(['success' => false, 'message' => 'Password is required.']);
    exit();
}

if ($role === 'patient') {

    $stmt = $conn->prepare("SELECT patient_id, name, password, status FROM patient WHERE email = ?");
    $stmt->bind_param('s', $email);
    $stmt->execute();
    $user = $stmt->get_result()->fetch_assoc();
    $stmt->close();

    if (!$user) {
        echo json_encode(['success' => false, 'message' => 'No account found with this email.']);
        exit();
    }
    if (!password_verify($password, $user['password'])) {
        echo json_encode(['success' => false, 'message' => 'Incorrect password.']);
        exit();
    }

    $_SESSION['user_id']   = $user['patient_id'];
    $_SESSION['user_name'] = $user['name'];
    $_SESSION['user_role'] = 'patient';

    echo json_encode([
        'success'  => true,
        'message'  => 'Welcome back, ' . $user['name'] . '!',
        'redirect' => '/Health-App/html/patient-dashboard.html',
        'session'  => ['id' => $user['patient_id'], 'name' => $user['name'], 'role' => 'patient']
    ]);

} elseif ($role === 'doctor') {

    $stmt = $conn->prepare("SELECT doctor_id, name, password, status FROM doctor WHERE email = ?");
    $stmt->bind_param('s', $email);
    $stmt->execute();
    $user = $stmt->get_result()->fetch_assoc();
    $stmt->close();

    if (!$user) {
        echo json_encode(['success' => false, 'message' => 'No doctor account found with this email.']);
        exit();
    }
    if (!password_verify($password, $user['password'])) {
        echo json_encode(['success' => false, 'message' => 'Incorrect password.']);
        exit();
    }
    if ($user['status'] === 'Pending') {
        echo json_encode(['success' => false, 'message' => 'Your account is pending admin approval.']);
        exit();
    }
    if ($user['status'] === 'Rejected') {
        echo json_encode(['success' => false, 'message' => 'Your account has been rejected. Please contact support.']);
        exit();
    }

    $_SESSION['user_id']   = $user['doctor_id'];
    $_SESSION['user_name'] = $user['name'];
    $_SESSION['user_role'] = 'doctor';

    echo json_encode([
        'success'  => true,
        'message'  => 'Welcome, Dr. ' . $user['name'] . '!',
        'redirect' => '/Health-App/html/doctor-dashboard.html',
        'session'  => ['id' => $user['doctor_id'], 'name' => $user['name'], 'role' => 'doctor']
    ]);

} elseif ($role === 'admin') {

    $stmt = $conn->prepare("SELECT admin_id, name, password FROM admin WHERE email = ?");
    $stmt->bind_param('s', $email);
    $stmt->execute();
    $user = $stmt->get_result()->fetch_assoc();
    $stmt->close();

    if (!$user) {
        echo json_encode(['success' => false, 'message' => 'No admin account found with this email.']);
        exit();
    }
    if (!password_verify($password, $user['password'])) {
        echo json_encode(['success' => false, 'message' => 'Incorrect password.']);
        exit();
    }

    $_SESSION['user_id']   = $user['admin_id'];
    $_SESSION['user_name'] = $user['name'];
    $_SESSION['user_role'] = 'admin';

    echo json_encode([
        'success'  => true,
        'message'  => 'Welcome, Admin!',
        'redirect' => '/Health-App/html/admin-dashboard.html',
        'session'  => ['id' => $user['admin_id'], 'name' => $user['name'], 'role' => 'admin']
    ]);

} else {
    echo json_encode(['success' => false, 'message' => 'Invalid role specified.']);
}

$conn->close();
?>