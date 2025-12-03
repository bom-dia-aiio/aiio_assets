import { Router } from 'express';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { createCategorySchema, updateCategorySchema } from '../schemas/category.schema';
import { supabaseAdmin } from '../lib/supabase';

const router = Router();

// All routes require authentication
router.use(authenticateToken);

// GET /api/categories
router.get('/', async (req: AuthRequest, res, next) => {
  try {
    const userId = req.userId!;

    const { data, error } = await supabaseAdmin
      .from('categories')
      .select('*')
      .eq('owner_id', userId)
      .order('nome', { ascending: true });

    if (error) throw error;

    res.json(data || []);
  } catch (error) {
    next(error);
  }
});

// POST /api/categories
router.post('/', async (req: AuthRequest, res, next) => {
  try {
    const userId = req.userId!;
    const validated = createCategorySchema.parse(req.body);

    const { data, error } = await supabaseAdmin
      .from('categories')
      .insert({
        ...validated,
        owner_id: userId
      })
      .select()
      .single();

    if (error) throw error;

    res.status(201).json(data);
  } catch (error) {
    next(error);
  }
});

// PUT /api/categories/:id
router.put('/:id', async (req: AuthRequest, res, next) => {
  try {
    const userId = req.userId!;
    const { id } = req.params;
    const validated = updateCategorySchema.parse(req.body);

    const { data, error } = await supabaseAdmin
      .from('categories')
      .update(validated)
      .eq('id', id)
      .eq('owner_id', userId)
      .select()
      .single();

    if (error) throw error;
    if (!data) {
      return res.status(404).json({ error: 'Categoria não encontrada' });
    }

    res.json(data);
  } catch (error) {
    next(error);
  }
});

// DELETE /api/categories/:id
router.delete('/:id', async (req: AuthRequest, res, next) => {
  try {
    const userId = req.userId!;
    const { id } = req.params;

    const { error } = await supabaseAdmin
      .from('categories')
      .delete()
      .eq('id', id)
      .eq('owner_id', userId);

    if (error) throw error;

    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export default router;

