import atexit
import os
import threading
import time

from dotenv import load_dotenv
from psycopg.rows import dict_row
from psycopg_pool import ConnectionPool

load_dotenv(override=True)
DATABASE_URL = os.getenv("DATABASE_URL")
SEGUNDOS_SEM_CONFERIR = 30

pool = None
trava = threading.Lock()


def configurar(conexao):
    conexao.execute("SET TIME ZONE 'UTC'")
    conexao.usada_em = time.monotonic()


def conferir(conexao):
    if time.monotonic() - conexao.usada_em > SEGUNDOS_SEM_CONFERIR:
        ConnectionPool.check_connection(conexao)


def obter_pool():
    global pool
    with trava:
        if pool is None:
            pool = ConnectionPool(
                DATABASE_URL,
                min_size=1,
                max_size=5,
                kwargs={"autocommit": True, "row_factory": dict_row},
                configure=configurar,
                check=conferir,
                open=True,
            )
            atexit.register(pool.close)
    return pool


def executar(sql, parametros=None):
    with obter_pool().connection() as conexao:
        cursor = conexao.execute(sql, parametros)
        conexao.usada_em = time.monotonic()
        if cursor.description is None:
            return []
        return cursor.fetchall()


def executar_um(sql, parametros=None):
    linhas = executar(sql, parametros)
    return linhas[0] if linhas else None
