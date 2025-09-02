const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get all jobs
router.get('/', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM jobs ORDER BY date_applied DESC');
  res.json(rows);
});

// Add a job
router.post('/', async (req, res) => {
  const { company, role, date_applied, status, notes } = req.body;
  await db.query('INSERT INTO jobs SET ?', { company, role, date_applied, status, notes });
  res.sendStatus(201);
});
router.put('/:id', async (req, res) => {
  const { status, notes } = req.body;
  const { id } = req.params;

  try {
    await db.query(
      'UPDATE jobs SET status = ?, notes = ? WHERE id = ?',
      [status, notes, id]
    );
    res.sendStatus(200);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a job
router.delete('/:id', async (req, res) => {
  await db.query('DELETE FROM jobs WHERE id = ?', [req.params.id]);
  res.sendStatus(204);
});

module.exports = router;
