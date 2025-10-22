import { Request, Response } from 'express';
import { db } from '../database/db';
import { CreateMemberDto, Member } from '../models/Member';

export const createMember = (req: Request, res: Response) => {
  const { name, age, zipcode, address }: CreateMemberDto = req.body;

  // Validation
  if (!name || !age || !zipcode || !address) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  if (age < 0 || age > 150) {
    return res.status(400).json({ error: 'Invalid age' });
  }

  const sql = 'INSERT INTO members (name, age, zipcode, address) VALUES (?, ?, ?, ?)';

  db.run(sql, [name, age, zipcode, address], function(err) {
    if (err) {
      console.error('Error inserting member:', err);
      return res.status(500).json({ error: 'Failed to create member' });
    }

    const newMember: Member = {
      id: this.lastID,
      name,
      age,
      zipcode,
      address
    };

    res.status(201).json({
      message: 'Member created successfully',
      member: newMember
    });
  });
};

export const getAllMembers = (req: Request, res: Response) => {
  const sql = 'SELECT * FROM members ORDER BY created_at DESC';

  db.all(sql, [], (err, rows) => {
    if (err) {
      console.error('Error fetching members:', err);
      return res.status(500).json({ error: 'Failed to fetch members' });
    }

    res.json({ members: rows });
  });
};
