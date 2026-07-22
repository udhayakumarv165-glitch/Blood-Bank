<?php
require "db.php";

if (isset($_GET['id'])) {
    // Get a single article
    $stmt = $pdo->prepare("SELECT * FROM news WHERE id = ?");
    $stmt->execute([$_GET['id']]);
    $article = $stmt->fetch(PDO::FETCH_ASSOC);
    echo json_encode($article ?: []);
} else {
    // Get all articles, newest first
    $stmt = $pdo->query("SELECT * FROM news ORDER BY created_at DESC");
    $articles = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($articles);
}
