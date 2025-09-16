<!DOCTYPE html>
<html>

<head>
    <title>Multiplication Table</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>
    <h1>Multiplication Table</h1>

    <p>To change the table, change the URL parameter.</p>

    <?php
        $num = (int)$_GET["number"];

        echo "<table>";
        echo "<tr><th> </th>";
        for ($i = 1; $i <= $num; $i++) {
            echo "<th>$i</th>";
        }
        echo "</tr>";
        for ($row = 1; $row <= $num; $row++) {
            echo "<tr>";
            echo "<th>$row</th>";
            for ($col = 1; $col <= $num; $col++) {
                echo "<td>" . ($row * $col) . "</td>";
            }
            echo "</tr>";
        }
        echo "</table>";
    ?>
</body>

</html>