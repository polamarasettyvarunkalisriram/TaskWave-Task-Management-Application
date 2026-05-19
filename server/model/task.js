
const { db } = require('../config/db');

const createtask = async (
  title,
  description,
  assigned_to,
  created_by,
  due_date
) => {

  try {

    const sql = `
      INSERT INTO task
      (title, description, assigned_to, created_by, due_date)
      VALUES (?, ?, ?, ?, ?)
    `;

    const [rows] = await db.execute(sql, [
      title,
      description,
      assigned_to,
      created_by,
      due_date
    ]);

    return rows;

  } catch (err) {
    throw err;
  }
};

const tasksbyid = async (user_id) => {
  try {
    const sql = 'select * from task where assigned_to = ?'
    const [rows] = await db.execute(sql, [user_id]);
    return rows
  }
  catch (err) {
    throw err;
  }
}
const alldata = async (user_id) => {
  try {
    const sql = 'select count(*) as taskcount from task where assigned_to=? roles='users'';
    const [rows] = await db.execute(sql, [user_id]);
    return rows;
  }
  catch (err) {
    throw err;
  }
}
const getalltaskbyuser = async () => {

  try {

    const sql = `
      SELECT
        t.title,
        u.name,
        t.description,
        t.status,
        t.id
      FROM task t
      JOIN users u
        ON t.assigned_to = u.user_id
      WHERE u.roles='user'
    `;

    const totalSql = `
      SELECT COUNT(*) AS totaltask
      FROM task t
      JOIN users u
        ON t.assigned_to = u.user_id
      WHERE u.roles = 'user'
    `;

    const [rows] =
      await db.execute(sql);

    const [rowss] =
      await db.execute(totalSql);

    return {

      totaltask:
        rowss[0].totaltask,

      data: rows

    };

  } catch (err) {

    throw err;

  }
};

module.exports = {
  createtask, tasksbyid, alldata,getalltaskbyuser
};