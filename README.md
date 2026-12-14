# TP17 — Comparer JSON, XML et Protobuf avec Node.js

Le projet sérialise les mêmes trois employés dans les trois formats, vérifie la désérialisation, écrit les fichiers dans `out/` et mesure le temps moyen d'encodage et de décodage en mémoire.

## Exécution

```powershell
npm ci
npm test
npm start
# Optionnel : nombre d'itérations
node src/index.js 50000
```

Les fichiers générés sont `out/data.json`, `out/data.xml`, `out/data.pb` et `out/results.json`. Le contrat de Protobuf est dans `employee.proto`. `.pb` désigne les données binaires ; `.proto` désigne le schéma.

Les mesures dépendent de la machine, de la version de Node.js, du nombre d'itérations et du démarrage du moteur JavaScript. Le script effectue un échauffement de 1000 appels par opération et n'inclut pas les accès disque dans le temps mesuré.
