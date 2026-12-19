const should = require('should');
const request = require('supertest');
const app = require('../index');
const URI = require('./spec_helper').URI;
const mongoose = require('mongoose');

const validUser = { password: 'Secret123', lastName: 'Doe', firstName: 'John', email: 'johndoe@exampledomain.com' };


describe('************* AUTH REGISTRATION *************', () => {
  function expectRegistrationError(overrides, expectedError, done) {
    request(app)
      .post('/api/auth/register')
      .set('X-Real-IP', URI)
      .type('form')
      .send(Object.assign({}, validUser, overrides))
      .expect(422)
      .end((err, res) => {
        if (err) { return done(err); }
        res.body.error.should.be.eql(expectedError);
        return done();
      });
  }

  after((done) => {
    const colls = 'users';
    mongoose.connection.collections[colls].drop(() => done());
  });

  it('should FAIL [422] to create a user without parameters', (done) => {
    request(app)
      .post('/api/auth/register')
      .set('X-Real-IP', URI)
      .expect(422)
      .end((err, res) => {
        if (err) done(err);

        res.body.error.should.be.eql('You must enter an email address.');
        done();
      });
  });

  it('should FAIL [422] to create a user with incomplete parameters', (done) => {
    request(app)
      .post('/api/auth/register')
      .set('X-Real-IP', URI)
      .type('form')
      .send({ email: 'johndoe@exampledomain.com', lastName: 'Doe', firstName: 'John' })
      .expect(422)
      .end((err, res) => {
        if (err) done(err);
        res.body.error.should.be.eql('You must enter a password.');
        done();
      });
  });

  it('should FAIL [422] to create a user with an invalid email format', (done) => {
    expectRegistrationError({ email: 'not-an-email' }, 'Please enter a valid email address.', done);
  });

  it('should FAIL [422] to create a user with a first name longer than 50 characters', (done) => {
    expectRegistrationError(
      { firstName: new Array(52).join('A') },
      'First and last names must be 50 characters or fewer.',
      done
    );
  });

  it('should FAIL [422] to create a user with a last name longer than 50 characters', (done) => {
    expectRegistrationError(
      { lastName: new Array(52).join('B') },
      'First and last names must be 50 characters or fewer.',
      done
    );
  });

  it('should FAIL [422] to create a user with a password shorter than 8 characters', (done) => {
    expectRegistrationError(
      { password: 'Ab1' },
      'Password must be 8-128 characters and include an uppercase letter, a lowercase letter, and a number.',
      done
    );
  });

  it('should FAIL [422] to create a user with a password missing an uppercase letter', (done) => {
    expectRegistrationError(
      { password: 'secret123' },
      'Password must be 8-128 characters and include an uppercase letter, a lowercase letter, and a number.',
      done
    );
  });

  it('should FAIL [422] to create a user with a password missing a lowercase letter', (done) => {
    expectRegistrationError(
      { password: 'SECRET123' },
      'Password must be 8-128 characters and include an uppercase letter, a lowercase letter, and a number.',
      done
    );
  });

  it('should FAIL [422] to create a user with a password missing a number', (done) => {
    expectRegistrationError(
      { password: 'SecretABC' },
      'Password must be 8-128 characters and include an uppercase letter, a lowercase letter, and a number.',
      done
    );
  });

  it('should FAIL [422] to create a user with a password longer than 128 characters', (done) => {
    expectRegistrationError(
      { password: `A${new Array(128).join('a')}1` },
      'Password must be 8-128 characters and include an uppercase letter, a lowercase letter, and a number.',
      done
    );
  });

  it('should FAIL [422] to create a user with names containing only whitespace', (done) => {
    expectRegistrationError(
      { firstName: '   ', lastName: '   ' },
      'You must enter your full name.',
      done
    );
  });

  it('should CREATE [201] a valid user', (done) => {
    request(app)
      .post('/api/auth/register')
      .set('X-Real-IP', URI)
      .type('form')
      .send(validUser)
      .expect(201)
      .end((err, res) => {
        if (err) done(err);
        res.body.token.should.be.an.instanceOf(String);
        res.body.user.should.be.an.instanceOf(Object);
        done();
      });
  });

  it('should FAIL [422] to create a user with occupied email', (done) => {
    request(app)
      .post('/api/auth/register')
      .set('X-Real-IP', URI)
      .type('form')
      .send(validUser)
      .expect(422)
      .end((err, res) => {
        if (err) done(err);
        res.body.error.should.be.eql('That email address is already in use.');
        done();
      });
  });
});

describe('************* AUTH LOGIN *************', () => {
  before((done) => {
    request(app)
      .post('/api/auth/register')
      .set('X-Real-IP', URI)
      .type('form')
      .send(validUser)
      .expect(201)
      .end((err) => {
        if (err) done(err);
        done();
      });
  });

  after((done) => {
    const colls = 'users';
    mongoose.connection.collections[colls].drop(() => done());
  });

  it('should FAIL [400] to login without parameters', (done) => {
    request(app)
      .post('/api/auth/login')
      .set('X-Real-IP', URI)
      .expect(400, done);
  });

  it('should FAIL [400] to login with bad parameters', (done) => {
    request(app)
      .post('/api/auth/login')
      .set('X-Real-IP', URI)
      .type('form')
      .send({ wrongparam: 'err' })
      .expect(400, done);
  });

  it('should FAIL [401] to login with invalid credentials', (done) => {
    request(app)
      .post('/api/auth/login')
      .set('X-Real-IP', URI)
      .type('form')
      .send({ email: 'err', password: '22' })
      .expect(401, done);
  });

  it('should LOGIN [200] with valid credential', (done) => {
    request(app)
      .post('/api/auth/login')
      .set('X-Real-IP', URI)
      .type('form')
      .send(validUser)
      .expect(200)
      .end((err, res) => {
        if (err) done(err);
        res.body.token.should.be.an.instanceOf(String);
        res.body.user.should.be.an.instanceOf(Object);
        done();
      });
  });
});
