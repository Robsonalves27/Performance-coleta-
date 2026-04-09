from fastapi import FastAPI, UploadFile, File
from pydantic import BaseModel
from typing import List

app = FastAPI(title="Dashboard de Performance de Coleta API")

class IndicatorResponse(BaseModel):
    total_cadastradas: int
    realizadas_dentro: int
    fora_meta: int
    pendentes: int
    realizado_percentual: float
    estimativa_percentual: float
    baixadas_ultima_hora: int

@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/dashboard/ate-13", response_model=IndicatorResponse)
def dashboard_ate_13():
    return IndicatorResponse(
        total_cadastradas=131,
        realizadas_dentro=13,
        fora_meta=8,
        pendentes=50,
        realizado_percentual=18.57,
        estimativa_percentual=90.0,
        baixadas_ultima_hora=13,
    )

@app.get("/dashboard/apos-13", response_model=IndicatorResponse)
def dashboard_apos_13():
    return IndicatorResponse(
        total_cadastradas=88,
        realizadas_dentro=22,
        fora_meta=5,
        pendentes=61,
        realizado_percentual=25.0,
        estimativa_percentual=84.0,
        baixadas_ultima_hora=7,
    )

@app.post("/upload")
async def upload_planilha(file: UploadFile = File(...)):
    return {
        "message": "Arquivo recebido com sucesso",
        "filename": file.filename,
        "next_step": "Implementar leitura da planilha e recálculo dos indicadores"
    }
