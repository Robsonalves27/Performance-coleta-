# Dashboard de Performance de Coleta

Repositório base completo para evolução do projeto de acompanhamento de performance de coleta.

## Estrutura
- `frontend/` Interface web do dashboard
- `backend/` API e processamento das regras
- `database/` Modelo de dados e scripts iniciais
- `docs/` Documentação funcional e técnica

## Objetivo
Construir um dashboard operacional com 3 áreas principais:
1. Até 13:00
2. Após 13:00
3. Importar Planilha

## Regras principais
- Cada nova planilha substitui completamente a base anterior
- Não armazenar histórico completo
- Usar apenas a última planilha importada
- Guardar somente a referência da carga anterior para cálculo de “Baixadas na última hora”

## Como rodar localmente

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

## Próximos passos
- Integrar upload real da planilha
- Conectar frontend ao backend
- Implementar alternância automática entre dashboards
- Validar regras com a planilha real
