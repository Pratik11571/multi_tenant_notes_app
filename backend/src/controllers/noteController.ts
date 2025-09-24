import { Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middleware/authMiddleware';

const prisma = new PrismaClient();

// Create a note
export const createNote = async (req: AuthRequest, res: Response) => {
  const { title, content } = req.body;
  const authorId = req.user!.id;
  const tenantId = req.user!.tenantId;

  try {
    // Subscription Feature Gating
    const tenant = await prisma.tenant.findUnique({ where: { id: tenantId } });
    if (tenant?.plan === 'FREE') {
      const noteCount = await prisma.note.count({ where: { tenantId } });
      if (noteCount >= 3) {
        return res.status(403).json({ message: 'Free plan limit of 3 notes reached. Please upgrade.' });
      }
    }

    const note = await prisma.note.create({
      data: { title, content, authorId, tenantId },
    });
    res.status(201).json(note);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create note' });
  }
};

// Get all notes for the current tenant
export const getNotes = async (req: AuthRequest, res: Response) => {
  try {
    const notes = await prisma.note.findMany({
      where: { tenantId: req.user!.tenantId },
      orderBy: { createdAt: 'desc' },
    });
    res.status(200).json(notes);
  } catch (error) {
    res.status(500).json({ message: 'Failed to retrieve notes' });
  }
};

// Get a single note
export const getNoteById = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  try {
    const note = await prisma.note.findFirst({
      where: { id, tenantId: req.user!.tenantId },
    });
    if (!note) {
      return res.status(404).json({ message: 'Note not found or you do not have permission to view it.' });
    }
    res.status(200).json(note);
  } catch (error) {
    res.status(500).json({ message: 'Failed to retrieve note' });
  }
};

// Update a note
export const updateNote = async (req: AuthRequest, res: Response) => {
    const { id } = req.params;
    const { title, content } = req.body;
    try {
        const note = await prisma.note.findFirst({
            where: { id, tenantId: req.user!.tenantId },
        });

        if (!note) {
            return res.status(404).json({ message: 'Note not found or you do not have permission to update it.' });
        }

        const updatedNote = await prisma.note.update({
            where: { id },
            data: { title, content },
        });
        res.status(200).json(updatedNote);
    } catch (error) {
        res.status(500).json({ message: 'Failed to update note' });
    }
};


// Delete a note
export const deleteNote = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  try {
    const note = await prisma.note.findFirst({
      where: { id, tenantId: req.user!.tenantId },
    });

    if (!note) {
      return res.status(404).json({ message: 'Note not found or you do not have permission to delete it.' });
    }

    await prisma.note.delete({
      where: { id },
    });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete note' });
  }
};