"use strict";var describe,it;module.link('mocha',{describe(v){describe=v},it(v){it=v}},0);var expect;module.link('chai',{expect(v){expect=v}},1);var Person;module.link('../src/person.js',{default(v){Person=v}},2);



// const { describe, it } = mocha;
// const { expect } = chai;

describe('Person', () => {
  it('should return a person instance from a string', () => {
    const person = Person.generateInstanceFromString(
      '1 Bike,Carro 20000 2020-01-01 2020-02-02'
    );
    const expected = {
      id: '1',
      vehicles: ['Bike', 'Carro'],
      kmTraveled: '20000',
      from: '2020-01-01',
      to: '2020-02-02',
    };

    expect(person).to.be.deep.equal(expected);
  })

  it('should format values', () => {
    const person = new Person({
      id: '1',
      vehicles: ['Bike', 'Carro'],
      kmTraveled: '20000',
      from: '2020-01-01',
      to: '2020-02-02',
    });

    const result = person.formatted('pt-BR');
    const expected = {
      id: 1,
      vehicles: 'Bike e Carro',
      kmTraveled: '20.000 km',
      from: '01 de janeiro de 2020',
      to: '02 de fevereiro de 2020',
    }

    expect(result).to.be.deep.equal(expected);
  })
});