const fs = require('node:fs');
const path = require('node:path');
const { performance } = require('node:perf_hooks');
const { isDeepStrictEqual } = require('node:util');
const codecs = require('./serialization');

const employees = [
  { id: 1, name: 'Ali', salary: 9000 },
  { id: 2, name: 'Kamal', salary: 22000 },
  { id: 3, name: 'Amal', salary: 23000 }
];
const data = { employee: employees };
const iterations = Number.parseInt(process.argv[2] || '10000', 10);
if (!Number.isInteger(iterations) || iterations < 1 || iterations > 1000000) {
  throw new Error('Nombre d’itérations attendu : 1 à 1000000');
}

function measure(fn, value) {
  for (let i = 0; i < 1000; i++) fn(value);
  const started = performance.now();
  for (let i = 0; i < iterations; i++) fn(value);
  return Number(((performance.now() - started) * 1000 / iterations).toFixed(3));
}

const outputDir = path.join(__dirname, '..', 'out');
fs.mkdirSync(outputDir, { recursive: true });
const formats = [
  ['JSON', 'data.json', codecs.encodeJson, codecs.decodeJson],
  ['XML', 'data.xml', codecs.encodeXml, codecs.decodeXml],
  ['Protobuf', 'data.pb', codecs.encodeProtobuf, codecs.decodeProtobuf]
];
const results = [];
for (const [format, filename, encode, decode] of formats) {
  const bytes = encode(data);
  if (!isDeepStrictEqual(decode(bytes), data)) throw new Error(`Aller-retour invalide : ${format}`);
  fs.writeFileSync(path.join(outputDir, filename), bytes);
  results.push({
    format,
    bytes: bytes.length,
    encodeMicroseconds: measure(encode, data),
    decodeMicroseconds: measure(decode, bytes)
  });
}
fs.writeFileSync(path.join(outputDir, 'results.json'), JSON.stringify({ iterations, results }, null, 2) + '\n');
console.table(results);
console.log(`Mesures enregistrées dans ${outputDir} (${iterations} itérations par opération).`);
