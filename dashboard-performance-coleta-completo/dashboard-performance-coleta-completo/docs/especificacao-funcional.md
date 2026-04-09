# Especificação Funcional

## Abas
### 1. Até 13:00
Exibir registros com `periodo_coleta = "Até as 13hrs"`.

### 2. Após 13:00
Exibir registros com `periodo_coleta = "Após as 13hrs"`.

### 3. Importar Planilha
Permitir substituição completa da base atual por uma nova planilha.

## Campos calculados
### periodo_coleta
- Se hora_referencia estiver vazia: `Após as 13hrs`
- Se hora_referencia <= 13:00 e unidade em:
  - DIADEMA
  - BARUERI
  - OSASCO
  - SAO BERNARDO DO CAMPO
  - GUARULHOS
  - SAO PAULO
  então: `Até as 13hrs`
- Senão: `Após as 13hrs`

### situacao_final
- Se tipo_origem = `SISTEMA-PROGRAMADA` e situacao_original = `CANCELADA`: `CANCELADA CLIENTE`
- Senão: `situacao_original`

### dentro_fora_ate_13h
- Se situacao_final vazio: vazio
- Se periodo_coleta = `Até as 13hrs` e situacao_final = `COLETADA` e diferenca_dias <= 0: `Dentro`
- Senão: `Fora`

### dentro_fora_apos_13h
- Se situacao_final vazio: vazio
- Se periodo_coleta = `Após as 13hrs` e situacao_final = `COLETADA` e diferenca_dias <= 1: `Dentro`
- Senão: `Fora`

## Indicadores
### Até 13:00
- Total cadastradas
- Realizadas dentro = `dentro_fora_ate_13h = Dentro`
- Fora da meta = `periodo_coleta = Até as 13hrs` e `situacao_final = COLETADA` e `dentro_fora_ate_13h = Fora`
- Pendentes = `periodo_coleta = Até as 13hrs` e `situacao_final != COLETADA`
- Realizado % = `(realizadas / total) * 100`
- Estimativa % = `((realizadas / horas_decorridas) * horas_totais) / total * 100`
- Baixadas última hora = `coletadas_atual - coletadas_anterior`

### Após 13:00
- Total cadastradas
- Realizadas dentro = `dentro_fora_apos_13h = Dentro`
- Fora da meta = `periodo_coleta = Após as 13hrs` e `situacao_final = COLETADA` e `dentro_fora_apos_13h = Fora`
- Pendentes = `periodo_coleta = Após as 13hrs` e `situacao_final != COLETADA`
- Realizado % = `(realizadas / total) * 100`
- Estimativa % = `((realizadas / horas_decorridas) * horas_totais) / total * 100`
- Baixadas última hora = `coletadas_atual - coletadas_anterior`
