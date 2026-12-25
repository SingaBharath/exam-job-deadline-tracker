const request = require('supertest');
const app = require('../src/app');
const { connectTestDB, clearTestDB, closeTestDB } = require('./setup');

beforeAll(connectTestDB, 30000);
afterEach(clearTestDB);
afterAll(closeTestDB, 15000);

async function registerAndGetToken(user) {
  const res = await request(app).post('/api/auth/register').send(user);
  return res.body.data.token;
}

describe('Notices API (/api/notices)', () => {
  const userA = { name: 'User A', email: 'a@example.com', password: 'password123' };
  const userB = { name: 'User B', email: 'b@example.com', password: 'password123' };

  const sampleNotice = {
    title: 'GATE 2027',
    organisation: 'IIT',
    category: 'exam',
    deadline: '2027-02-01',
    officialLink: 'https://gate.iitk.ac.in',
    notes: 'Prepare CS syllabus',
    status: 'saved',
  };

  test('blocks unauthenticated access to /api/notices', async () => {
    const res = await request(app).get('/api/notices');
    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });

  test('creates, lists, updates, and deletes a notice', async () => {
    const token = await registerAndGetToken(userA);

    // Create
    const createRes = await request(app)
      .post('/api/notices')
      .set('Authorization', `Bearer ${token}`)
      .send(sampleNotice);
    expect(createRes.status).toBe(201);
    const noticeId = createRes.body.data.notice._id;

    // List
    const listRes = await request(app)
      .get('/api/notices')
      .set('Authorization', `Bearer ${token}`);
    expect(listRes.status).toBe(200);
    expect(listRes.body.data.notices).toHaveLength(1);

    // Update
    const updateRes = await request(app)
      .put(`/api/notices/${noticeId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ status: 'applied' });
    expect(updateRes.status).toBe(200);
    expect(updateRes.body.data.notice.status).toBe('applied');

    // Delete
    const deleteRes = await request(app)
      .delete(`/api/notices/${noticeId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(deleteRes.status).toBe(200);

    // Confirm deleted
    const afterRes = await request(app)
      .get(`/api/notices/${noticeId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(afterRes.status).toBe(404);
  });

  test('validates notice input on create', async () => {
    const token = await registerAndGetToken(userA);
    const res = await request(app)
      .post('/api/notices')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: '',
        organisation: '',
        category: 'invalid',
        deadline: 'not-a-date',
        officialLink: 'ftp://bad-url.com',
        status: 'unknown',
      });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.error.details.length).toBeGreaterThanOrEqual(5);
  });

  test('rejects invalid notice ID format with 400', async () => {
    const token = await registerAndGetToken(userA);
    const res = await request(app)
      .get('/api/notices/not-a-valid-object-id')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test('supports search, category/status filters, and deadline sorting', async () => {
    const token = await registerAndGetToken(userA);

    await request(app)
      .post('/api/notices')
      .set('Authorization', `Bearer ${token}`)
      .send({ ...sampleNotice, title: 'SDE Intern', category: 'job', deadline: '2027-01-10', status: 'applied' });

    await request(app)
      .post('/api/notices')
      .set('Authorization', `Bearer ${token}`)
      .send({ ...sampleNotice, title: 'GATE Exam', category: 'exam', deadline: '2027-03-10', status: 'saved' });

    const searchRes = await request(app)
      .get('/api/notices?search=GATE')
      .set('Authorization', `Bearer ${token}`);
    expect(searchRes.body.data.notices).toHaveLength(1);
    expect(searchRes.body.data.notices[0].title).toBe('GATE Exam');

    const filterRes = await request(app)
      .get('/api/notices?category=job&status=applied')
      .set('Authorization', `Bearer ${token}`);
    expect(filterRes.body.data.notices).toHaveLength(1);
    expect(filterRes.body.data.notices[0].title).toBe('SDE Intern');

    const sortDescRes = await request(app)
      .get('/api/notices?sort=desc')
      .set('Authorization', `Bearer ${token}`);
    expect(sortDescRes.body.data.notices[0].title).toBe('GATE Exam');
  });

  test('blocks a user from viewing, editing, or deleting another user’s notice', async () => {
    const tokenA = await registerAndGetToken(userA);
    const tokenB = await registerAndGetToken(userB);

    const created = await request(app)
      .post('/api/notices')
      .set('Authorization', `Bearer ${tokenA}`)
      .send(sampleNotice);
    const noticeId = created.body.data.notice._id;

    // User B cannot list User A's notices
    const listB = await request(app)
      .get('/api/notices')
      .set('Authorization', `Bearer ${tokenB}`);
    expect(listB.body.data.notices).toHaveLength(0);

    // User B cannot view, update, or delete User A's notice
    const getB = await request(app)
      .get(`/api/notices/${noticeId}`)
      .set('Authorization', `Bearer ${tokenB}`);
    expect(getB.status).toBe(404);

    const putB = await request(app)
      .put(`/api/notices/${noticeId}`)
      .set('Authorization', `Bearer ${tokenB}`)
      .send({ title: 'Hacked' });
    expect(putB.status).toBe(404);

    const delB = await request(app)
      .delete(`/api/notices/${noticeId}`)
      .set('Authorization', `Bearer ${tokenB}`);
    expect(delB.status).toBe(404);
  });
});
