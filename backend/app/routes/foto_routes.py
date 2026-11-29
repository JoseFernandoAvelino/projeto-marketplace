from fastapi import APIRouter, File, UploadFile

from app.use_cases import fotos

router = APIRouter(tags=["Fotos"])


@router.post("/uploads")
def upload_imagem(file: UploadFile = File(...)):
    return fotos.enviar_foto.executar(file.filename, file.file)
