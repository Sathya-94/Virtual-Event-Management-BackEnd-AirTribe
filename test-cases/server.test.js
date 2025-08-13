const t = require('tap');
const request = require('supertest');
const app = require('../server');

// Helpers
function authHeader(token) {
  return { Authorization: `Bearer ${token}` };
}

t.test('Health endpoint', async (t) => {
  const res = await request(app).get('/health');
  t.equal(res.status, 200);
  t.same(res.body, { status: 'ok' });
});

t.test('Auth and Events flow', async (t) => {
  // Register organizer
  const orgRes = await request(app)
    .post('/register')
    .send({ name: 'Org', email: 'org@test.com', password: 'Passw0rd!', role: 'organizer' });
  t.equal(orgRes.status, 201, 'organizer registered');
  t.ok(orgRes.body.token, 'organizer token issued');
  const orgToken = orgRes.body.token;

  // Register attendee
  const attRes = await request(app)
    .post('/register')
    .send({ name: 'Att', email: 'att@test.com', password: 'Passw0rd!', role: 'attendee' });
  t.equal(attRes.status, 201, 'attendee registered');
  t.ok(attRes.body.token, 'attendee token issued');
  const attToken = attRes.body.token;

  // Login organizer
  const orgLogin = await request(app)
    .post('/login')
    .send({ email: 'org@test.com', password: 'Passw0rd!' });
  t.equal(orgLogin.status, 200, 'organizer login ok');

  // Organizer creates event
  const createEvent = await request(app)
    .post('/events')
    .set(authHeader(orgToken))
    .send({ title: 'Kickoff', description: 'Welcome', date: '2025-08-15', time: '10:00' });
  t.equal(createEvent.status, 201, 'event created');
  const eventId = createEvent.body.id;

  // List events (org)
  const listEvents = await request(app)
    .get('/events')
    .set(authHeader(orgToken));
  t.equal(listEvents.status, 200);
  t.ok(Array.isArray(listEvents.body));
  t.equal(listEvents.body.length, 1);

  // Attendee registers for event
  const reg = await request(app)
    .post(`/events/${eventId}/register`)
    .set(authHeader(attToken));
  t.equal(reg.status, 200);
  t.hasStrict(reg.body.participants, [2]);

  // Attendee views their events
  const myEvents = await request(app)
    .get('/me/events')
    .set(authHeader(attToken));
  t.equal(myEvents.status, 200);
  t.equal(myEvents.body.length, 1);
  t.equal(myEvents.body[0].id, eventId);

  // Organizer updates event
  const upd = await request(app)
    .put(`/events/${eventId}`)
    .set(authHeader(orgToken))
    .send({ description: 'Updated' });
  t.equal(upd.status, 200);
  t.equal(upd.body.description, 'Updated');

  // Organizer deletes event
  const del = await request(app)
    .delete(`/events/${eventId}`)
    .set(authHeader(orgToken));
  t.equal(del.status, 204);
});

t.test('Authorization guards', async (t) => {
  // Register attendee only
  const attRes = await request(app)
    .post('/register')
    .send({ name: 'OnlyAtt', email: 'onlyatt@test.com', password: 'Passw0rd!', role: 'attendee' });
  const attToken = attRes.body.token;

  // Attendee cannot create event
  const createRes = await request(app)
    .post('/events')
    .set(authHeader(attToken))
    .send({ title: 'Nope', date: '2025-08-16', time: '11:00' });
  t.equal(createRes.status, 403);
});


