-- CreateTable
CREATE TABLE "Usuario" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "senha_hash" TEXT NOT NULL,
    "numero_conta" TEXT NOT NULL,
    "saldo" REAL NOT NULL DEFAULT 0.0
);

-- CreateTable
CREATE TABLE "Transacao" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "valor" REAL NOT NULL,
    "data_transacao" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "conta_origem_id" INTEGER NOT NULL,
    "conta_destino_id" INTEGER NOT NULL,
    CONSTRAINT "Transacao_conta_origem_id_fkey" FOREIGN KEY ("conta_origem_id") REFERENCES "Usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Transacao_conta_destino_id_fkey" FOREIGN KEY ("conta_destino_id") REFERENCES "Usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Usuario_email_key" ON "Usuario"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Usuario_numero_conta_key" ON "Usuario"("numero_conta");
