CREATE TABLE IF NOT EXISTS cargas (
  id INTEGER PRIMARY KEY,
  nome_arquivo TEXT NOT NULL,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS coletas_atuais (
  id_coleta TEXT PRIMARY KEY,
  unidade TEXT,
  hora_referencia TEXT,
  tipo_origem TEXT,
  situacao_original TEXT,
  situacao_final TEXT,
  diferenca_dias INTEGER,
  periodo_coleta TEXT,
  dentro_fora_ate_13h TEXT,
  dentro_fora_apos_13h TEXT,
  data_inclusao TEXT,
  hora_inclusao TEXT,
  data_coleta TEXT,
  hora_coleta TEXT
);

CREATE TABLE IF NOT EXISTS referencia_carga_anterior (
  id INTEGER PRIMARY KEY,
  total_coletadas INTEGER,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
