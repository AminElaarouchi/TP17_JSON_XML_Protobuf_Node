const fs = require('node:fs');
const path = require('node:path');
const protobuf = require('protobufjs');
const xml = require('xml-js');

const root = protobuf.parse(fs.readFileSync(path.join(__dirname, '..', 'employee.proto'), 'utf8')).root;
const EmployeeList = root.lookupType('Employees');

function encodeJson(data) {
  return Buffer.from(JSON.stringify(data), 'utf8');
}

function decodeJson(bytes) {
  return JSON.parse(bytes.toString('utf8'));
}

function encodeXml(data) {
  return Buffer.from(xml.js2xml({ employees: { employee: data.employee.map(person => ({
    id: { _text: person.id },
    name: { _text: person.name },
    salary: { _text: person.salary }
  })) } }, { compact: true }), 'utf8');
}

function decodeXml(bytes) {
  const parsed = xml.xml2js(bytes.toString('utf8'), { compact: true }).employees.employee;
  return {
    employee: (Array.isArray(parsed) ? parsed : [parsed]).map(person => ({
      id: Number(person.id._text),
      name: person.name._text,
      salary: Number(person.salary._text)
    }))
  };
}

function encodeProtobuf(data) {
  const error = EmployeeList.verify(data);
  if (error) throw new Error(error);
  return Buffer.from(EmployeeList.encode(EmployeeList.create(data)).finish());
}

function decodeProtobuf(bytes) {
  return EmployeeList.toObject(EmployeeList.decode(bytes), { defaults: true });
}

module.exports = { encodeJson, decodeJson, encodeXml, decodeXml, encodeProtobuf, decodeProtobuf };
