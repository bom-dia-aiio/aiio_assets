import { Router } from 'express';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { createAssetSchema, updateAssetSchema } from '../schemas/asset.schema';
import { supabaseAdmin } from '../lib/supabase';

const router = Router();

// All routes require authentication
router.use(authenticateToken);

// GET /api/assets
router.get('/', async (req: AuthRequest, res, next) => {
  try {
    const { search, status, category_id, page = '1', pageSize = '50' } = req.query;
    const userId = req.userId!;
    const pageNum = parseInt(page as string);
    const pageSizeNum = parseInt(pageSize as string);
    const offset = (pageNum - 1) * pageSizeNum;

    let query = supabaseAdmin
      .from('assets')
      .select('*, categories(nome)', { count: 'exact' })
      .eq('owner_id', userId)
      .order('created_at', { ascending: false })
      .range(offset, offset + pageSizeNum - 1);

    if (search) {
      query = query.or(`nome.ilike.%${search}%,codigo.ilike.%${search}%`);
    }

    if (status) {
      query = query.eq('status', status);
    }

    if (category_id) {
      query = query.eq('categoria_id', category_id);
    }

    const { data, error, count } = await query;

    if (error) throw error;

    res.json({
      data: data || [],
      pagination: {
        page: pageNum,
        pageSize: pageSizeNum,
        total: count || 0,
        totalPages: Math.ceil((count || 0) / pageSizeNum)
      }
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/assets
router.post('/', async (req: AuthRequest, res, next) => {
  try {
    const userId = req.userId!;
    const validated = createAssetSchema.parse(req.body);

    const { data, error } = await supabaseAdmin
      .from('assets')
      .insert({
        ...validated,
        owner_id: userId
      })
      .select('*, categories(nome)')
      .single();

    if (error) throw error;

    res.status(201).json(data);
  } catch (error) {
    next(error);
  }
});

// PUT /api/assets/:id
router.put('/:id', async (req: AuthRequest, res, next) => {
  try {
    const userId = req.userId!;
    const { id } = req.params;
    const validated = updateAssetSchema.parse(req.body);

    const { data, error } = await supabaseAdmin
      .from('assets')
      .update(validated)
      .eq('id', id)
      .eq('owner_id', userId)
      .select('*, categories(nome)')
      .single();

    if (error) throw error;
    if (!data) {
      return res.status(404).json({ error: 'Ativo não encontrado' });
    }

    res.json(data);
  } catch (error) {
    next(error);
  }
});

// DELETE /api/assets/:id
router.delete('/:id', async (req: AuthRequest, res, next) => {
  try {
    const userId = req.userId!;
    const { id } = req.params;

    const { error } = await supabaseAdmin
      .from('assets')
      .delete()
      .eq('id', id)
      .eq('owner_id', userId);

    if (error) throw error;

    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

// POST /api/assets/:id/baixar
router.post('/:id/baixar', async (req: AuthRequest, res, next) => {
  try {
    const userId = req.userId!;
    const { id } = req.params;

    const { data, error } = await supabaseAdmin
      .from('assets')
      .update({ status: 'baixado' })
      .eq('id', id)
      .eq('owner_id', userId)
      .select('*, categories(nome)')
      .single();

    if (error) throw error;
    if (!data) {
      return res.status(404).json({ error: 'Ativo não encontrado' });
    }

    res.json(data);
  } catch (error) {
    next(error);
  }
});

export default router;

