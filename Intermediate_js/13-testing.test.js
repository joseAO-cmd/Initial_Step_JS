

import test from 'node:test';
const sum = require('./12-Testing');

test("Suma de 3 + 5 tiene que ser 8", ()=> {
    expect(sum(3,5)).toBe(8)
})