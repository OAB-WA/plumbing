<?php

$senderEmail    = 'Website Contact <example@yourdomain.com>'; // This is the email address that will appear as the sender of the message. It should be a real email from your website’s domain.
$recipientEmail = 'Your Name <example@yourdomain.com>';      // This is the email address where you want to receive the messages sent from the contact form. Use your real email here.
$emailSubject   = 'New message from contact form';

$fieldMap = [
    'name'         => 'Name',
    'email'        => 'Email',
    'phone_number' => 'Phone Number',
    'subject'      => 'Subject',
    'message'      => 'Message'
];

$successMsg = '✅ Your message has been sent successfully! We will respond soon.';
$failureMsg = '🚫 There was a problem with your submission. Please correct errors and try again.';

$validationRules = [
    'name' => [
        'required' => true,
        'max'      => 100,
        'pattern'  => '/^[\p{L} \'-]+$/u' // letters, spaces, apostrophes, hyphens
    ],
    'email' => [
        'required' => true,
        'filter'   => FILTER_VALIDATE_EMAIL
    ],
    'phone_number' => [
        'required' => false,
        'pattern'  => '/^\d{6,20}$/' // only digits, length 6-20
    ],
    'subject' => [
        'required' => false,
        'max'      => 150
    ],
    'message' => [
        'required' => true,
        'max'      => 2000
    ]
];

error_reporting(E_ALL & ~E_NOTICE);

try {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST' || empty($_POST)) {
        throw new Exception('Invalid request.');
    }

    $cleanData = [];
    $errors = [];

    foreach ($validationRules as $field => $rules) {
        $value = trim($_POST[$field] ?? '');

        // Required check
        if (!empty($rules['required']) && $value === '') {
            $errors[$field] = "{$fieldMap[$field]} is required.";
            continue;
        }

        // If field is optional and empty, skip other checks
        if ($value === '') {
            $cleanData[$field] = '';
            continue;
        }

        // Max length check
        if (!empty($rules['max']) && mb_strlen($value) > $rules['max']) {
            $errors[$field] = "{$fieldMap[$field]} exceeds maximum length of {$rules['max']} characters.";
            continue;
        }

        // Pattern check
        if (!empty($rules['pattern']) && !preg_match($rules['pattern'], $value)) {
            if ($field === 'phone_number') {
                $errors[$field] = "{$fieldMap[$field]} must contain only digits and be 6 to 20 characters long.";
            } else {
                $errors[$field] = "{$fieldMap[$field]} has invalid characters.";
            }
            continue;
        }

        // Filter check (like email)
        if (!empty($rules['filter']) && !filter_var($value, $rules['filter'])) {
            $errors[$field] = "Invalid {$fieldMap[$field]}.";
            continue;
        }

        $cleanData[$field] = strip_tags($value);
    }

    if (!empty($errors)) {
        throw new Exception('Validation failed.');
    }

    // Build email body
    $body = "You have received a new message from your website:\n";
    $body .= "-------------------------------------------\n";
    foreach ($fieldMap as $field => $label) {
        if (isset($cleanData[$field]) && $cleanData[$field] !== '') {
            $body .= "{$label}: {$cleanData[$field]}\n";
        }
    }

    $headers = [
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'From: ' . $senderEmail,
    ];

    // Only add Reply-To if valid user email exists
    if (!empty($cleanData['email'])) {
        $headers[] = 'Reply-To: ' . $cleanData['email'];
    }

    // Use -f param to set Return-Path to reduce spam likelihood
    $sendmailParams = '-fexample@yourdomain.com'; // Must match sender domain

    $encodedSubject = sprintf("=?UTF-8?B?%s?=", base64_encode($emailSubject));

    if (!mail($recipientEmail, $encodedSubject, $body, implode("\r\n", $headers), $sendmailParams)) {
        throw new Exception('Failed to send email.');
    }

    $response = [
        'type' => 'success',
        'message' => $successMsg,
        'errors' => []
    ];

} catch (Exception $e) {
    $response = [
        'type' => 'danger',
        'message' => $failureMsg,
        'errors' => $errors ?? []
    ];
}

// JSON response for AJAX requests
header('Content-Type: application/json');
echo json_encode($response);
exit;
