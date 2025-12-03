-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Categories table
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    nome TEXT NOT NULL,
    depreciacao_padrao_meses INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(owner_id, nome)
);

-- Assets table
CREATE TABLE assets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    codigo TEXT NOT NULL,
    nome TEXT NOT NULL,
    categoria_id UUID REFERENCES categories(id) ON DELETE SET NULL,
    data_aquisicao DATE NOT NULL,
    valor_aquisicao NUMERIC(15, 2) NOT NULL,
    valor_residual NUMERIC(15, 2) DEFAULT 0,
    vida_util_meses INTEGER NOT NULL,
    metodo_depreciacao TEXT DEFAULT 'linear' CHECK (metodo_depreciacao IN ('linear')),
    localizacao TEXT,
    responsavel TEXT,
    status TEXT NOT NULL DEFAULT 'ativo' CHECK (status IN ('ativo', 'baixado', 'manutencao')),
    observacoes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(owner_id, codigo)
);

-- Indexes
CREATE INDEX idx_assets_owner_status ON assets(owner_id, status);
CREATE INDEX idx_assets_owner_codigo ON assets(owner_id, codigo);
CREATE INDEX idx_categories_owner ON categories(owner_id);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for updated_at
CREATE TRIGGER update_categories_updated_at BEFORE UPDATE ON categories
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_assets_updated_at BEFORE UPDATE ON assets
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE assets ENABLE ROW LEVEL SECURITY;

-- RLS Policies for categories
CREATE POLICY "Users can view own categories"
    ON categories FOR SELECT
    USING (owner_id = auth.uid());

CREATE POLICY "Users can insert own categories"
    ON categories FOR INSERT
    WITH CHECK (owner_id = auth.uid());

CREATE POLICY "Users can update own categories"
    ON categories FOR UPDATE
    USING (owner_id = auth.uid());

CREATE POLICY "Users can delete own categories"
    ON categories FOR DELETE
    USING (owner_id = auth.uid());

-- RLS Policies for assets
CREATE POLICY "Users can view own assets"
    ON assets FOR SELECT
    USING (owner_id = auth.uid());

CREATE POLICY "Users can insert own assets"
    ON assets FOR INSERT
    WITH CHECK (owner_id = auth.uid());

CREATE POLICY "Users can update own assets"
    ON assets FOR UPDATE
    USING (owner_id = auth.uid());

CREATE POLICY "Users can delete own assets"
    ON assets FOR DELETE
    USING (owner_id = auth.uid());

