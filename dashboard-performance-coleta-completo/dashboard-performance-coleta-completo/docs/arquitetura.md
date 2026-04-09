# Arquitetura Sugerida

## Frontend
- React + Vite
- Dashboard com cards, gauges e gráfico de barras
- Tela de importação da planilha
- Alternância automática entre as visões Até 13:00 e Após 13:00

## Backend
- FastAPI
- Endpoint para upload da planilha
- Processamento das regras de negócio
- Endpoints de resumo para dashboard

## Banco
- PostgreSQL ou SQLite para fase inicial
- Tabela principal da carga atual
- Tabela simples para referência da carga anterior
