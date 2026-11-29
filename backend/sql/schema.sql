DROP TABLE IF EXISTS favoritos, leituras, mensagens, propostas, conversas, destaques, produtos, lojas, usuarios CASCADE;

CREATE TABLE usuarios (
  id         SERIAL PRIMARY KEY,
  nome       VARCHAR(100) NOT NULL,
  cpf        VARCHAR(11)  UNIQUE,
  email      VARCHAR(150) NOT NULL UNIQUE,
  senha      TEXT         NOT NULL,
  foto_url   TEXT         NOT NULL DEFAULT '',
  cidade     VARCHAR(55)  NOT NULL DEFAULT '',
  estado     VARCHAR(2)   NOT NULL DEFAULT '',
  verificado BOOLEAN      NOT NULL DEFAULT FALSE,
  criado_em  TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE TABLE lojas (
  usuario_id  INTEGER     PRIMARY KEY REFERENCES usuarios(id) ON DELETE CASCADE,
  cnpj        VARCHAR(14) NOT NULL UNIQUE,
  telefone    VARCHAR(11) NOT NULL,
  whatsapp    BOOLEAN     NOT NULL DEFAULT FALSE
);

CREATE TABLE produtos (
  id               SERIAL PRIMARY KEY,
  vendedor_id      INTEGER       NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  titulo           VARCHAR(70)   NOT NULL,
  descricao        TEXT          NOT NULL DEFAULT '',
  categoria        VARCHAR(30)   NOT NULL,
  preco            NUMERIC(10,2) NOT NULL,
  condicao         VARCHAR(20)   NOT NULL,  
  aceita_proposta  BOOLEAN       NOT NULL DEFAULT TRUE,
  faz_entrega      BOOLEAN       NOT NULL DEFAULT FALSE,
  aceita_troca     BOOLEAN       NOT NULL DEFAULT FALSE,
  localizacao      VARCHAR(120)  NOT NULL DEFAULT '',
  cidade           VARCHAR(55)   NOT NULL DEFAULT '',
  estado           VARCHAR(2)    NOT NULL DEFAULT '',
  imagens          TEXT[]        NOT NULL DEFAULT '{}',
  pausado          BOOLEAN       NOT NULL DEFAULT FALSE,
  tem_estoque      BOOLEAN       NOT NULL DEFAULT FALSE,
  vendido          BOOLEAN       NOT NULL DEFAULT FALSE,
  criado_em        TIMESTAMP     NOT NULL DEFAULT NOW()
);

CREATE TABLE favoritos (
  usuario_id  INTEGER   NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  produto_id  INTEGER   NOT NULL REFERENCES produtos(id) ON DELETE CASCADE,
  criado_em   TIMESTAMP NOT NULL DEFAULT NOW(),
  PRIMARY KEY (usuario_id, produto_id)
);

CREATE TABLE destaques (
  id          SERIAL PRIMARY KEY,
  produto_id  INTEGER       NOT NULL REFERENCES produtos(id) ON DELETE CASCADE,
  valor       NUMERIC(10,2) NOT NULL,
  criado_em   TIMESTAMP     NOT NULL DEFAULT NOW()
);


CREATE TABLE conversas (
  id            SERIAL PRIMARY KEY,
  produto_id    INTEGER   NOT NULL REFERENCES produtos(id) ON DELETE CASCADE,
  comprador_id  INTEGER   NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  vendedor_id   INTEGER   NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  criado_em     TIMESTAMP NOT NULL DEFAULT NOW(),
  UNIQUE (produto_id, comprador_id)
);

CREATE TABLE propostas (
  id           SERIAL PRIMARY KEY,
  conversa_id  INTEGER       NOT NULL REFERENCES conversas(id) ON DELETE CASCADE,
  valor        NUMERIC(10,2) NOT NULL,
  status       VARCHAR(10)   NOT NULL DEFAULT 'pendente', 
  criado_em    TIMESTAMP     NOT NULL DEFAULT NOW()
);

CREATE TABLE mensagens (
  id            SERIAL PRIMARY KEY,
  conversa_id   INTEGER     NOT NULL REFERENCES conversas(id) ON DELETE CASCADE,
  remetente_id  INTEGER     NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  texto         TEXT        NOT NULL,
  tipo          VARCHAR(10) NOT NULL DEFAULT 'texto',  
  proposta_id   INTEGER     REFERENCES propostas(id) ON DELETE CASCADE,
  imagem_url    TEXT        NOT NULL DEFAULT '',
  criado_em     TIMESTAMP   NOT NULL DEFAULT NOW()
);

CREATE TABLE leituras (
  conversa_id         INTEGER NOT NULL REFERENCES conversas(id) ON DELETE CASCADE,
  usuario_id          INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  ultima_mensagem_id  INTEGER NOT NULL,
  PRIMARY KEY (conversa_id, usuario_id)
);

ALTER TABLE usuarios  ENABLE ROW LEVEL SECURITY;
ALTER TABLE lojas     ENABLE ROW LEVEL SECURITY;
ALTER TABLE produtos  ENABLE ROW LEVEL SECURITY;
ALTER TABLE destaques ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversas ENABLE ROW LEVEL SECURITY;
ALTER TABLE propostas ENABLE ROW LEVEL SECURITY;
ALTER TABLE mensagens ENABLE ROW LEVEL SECURITY;
ALTER TABLE leituras  ENABLE ROW LEVEL SECURITY;
ALTER TABLE favoritos ENABLE ROW LEVEL SECURITY;