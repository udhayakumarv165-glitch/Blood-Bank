<?php
require "db.php";

$data = json_decode(file_get_contents("php://input"), true);

$title = trim($data['title'] ?? '');
$content = trim($data['content'] ?? '');
$author = trim($data['author'] ?? 'Admin');
$category = trim($data['category'] ?? 'General');
$imageUrl = trim($data['imageUrl'] ?? '');

if ($title === '' || $content === '') {
    http_response_code(400);
    echo json_encode(["error" => "Title and content are required"]);
    exit();
}

$stmt = $pdo->prepare(
    "INSERT INTO news (title, content, author, category, image_url) VALUES (?, ?, ?, ?, ?)"
);
$stmt->execute([$title, $content, $author, $category, $imageUrl]);

echo json_encode([
    "success" => true,
    "id" => $pdo->lastInsertId()
]);
