import { Router } from 'express';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { supabaseAdmin } from '../lib/supabase';

const router = Router();

// All routes require authentication
router.use(authenticateToken);

// GET /api/metrics
router.get('/', async (req: AuthRequest, res, next) => {
  try {
    const userId = req.userId!;

    // Total de ativos (status = ativo)
    const { count: totalAtivos } = await supabaseAdmin
      .from('assets')
      .select('*', { count: 'exact', head: true })
      .eq('owner_id', userId)
      .eq('status', 'ativo');

    // Valor total (soma valor_aquisicao onde status=ativo)
    const { data: ativosData } = await supabaseAdmin
      .from('assets')
      .select('valor_aquisicao, valor_residual, vida_util_meses')
      .eq('owner_id', userId)
      .eq('status', 'ativo');

    const valorTotal = ativosData?.reduce((sum, asset) => {
      return sum + Number(asset.valor_aquisicao || 0);
    }, 0) || 0;

    // Depreciação mensal total (soma de todas as depreciações mensais)
    const depreciacaoMensalTotal = ativosData?.reduce((sum, asset) => {
      const valorDepreciavel = Number(asset.valor_aquisicao || 0) - Number(asset.valor_residual || 0);
      const depreciacaoMensal = valorDepreciavel / Number(asset.vida_util_meses || 1);
      return sum + depreciacaoMensal;
    }, 0) || 0;

    // Ativos em manutenção
    const { count: emManutencao } = await supabaseAdmin
      .from('assets')
      .select('*', { count: 'exact', head: true })
      .eq('owner_id', userId)
      .eq('status', 'manutencao');

    // Ativos baixados
    const { count: baixados } = await supabaseAdmin
      .from('assets')
      .select('*', { count: 'exact', head: true })
      .eq('owner_id', userId)
      .eq('status', 'baixado');

    res.json({
      totalAtivos: totalAtivos || 0,
      valorTotal: Number(valorTotal.toFixed(2)),
      depreciacaoMensalTotal: Number(depreciacaoMensalTotal.toFixed(2)),
      emManutencao: emManutencao || 0,
      baixados: baixados || 0
    });
  } catch (error) {
    next(error);
  }
});

export default router;

