CREATE TABLE IF NOT EXISTS inmo_eventos(id text PRIMARY KEY, telefono text NOT NULL, creado timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS inmo_prospectos(telefono text PRIMARY KEY, estado jsonb NOT NULL DEFAULT '{}', score integer NOT NULL DEFAULT 0 CHECK(score BETWEEN 0 AND 100), humano boolean NOT NULL DEFAULT false, actualizado timestamptz DEFAULT now());
