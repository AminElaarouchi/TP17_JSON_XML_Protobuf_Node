const test = require('node:test');
const assert = require('node:assert/strict');
const codecs = require('../src/serialization');

test('les trois formats restituent les employés et les salaires', () => {
  const input = { employee: [
    { id: 1, name: 'Ali & Amal', salary: 9000 },
    { id: 2, name: 'Kamal', salary: 22000 }
  ] };
  for (const [encode, decode] of [
    [codecs.encodeJson, codecs.decodeJson],
    [codecs.encodeXml, codecs.decodeXml],
    [codecs.encodeProtobuf, codecs.decodeProtobuf]
  ]) {
    assert.deepEqual(decode(encode(input)), input);
  }
});

test('le schéma Protobuf rejette une donnée de type erroné', () => {
  assert.throws(() => codecs.encodeProtobuf({ employee: [{ id: 'abc', name: 'Ali', salary: 1 }] }));
});
