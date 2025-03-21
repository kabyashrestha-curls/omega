import type { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    const { name, description, userId } = req.body;

    try {
      const project = await prisma.project.create({
        data: {
          name,
          description,
          userId: parseInt(userId, 10),
        },
      });
      res.status(200).json(project);
    } catch (error) {
      res.status(500).json({ error: 'Error creating project' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
