<?php
$nom = isset($_POST['nom']) ? mb_strtoupper(trim($_POST['nom']), 'UTF-8') : '';
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Résultat</title>
</head>
<body>
    <h1>Bonjour <span id="resultat-nom"><?= htmlspecialchars($nom, ENT_QUOTES, 'UTF-8') ?></span></h1>
</body>
</html>