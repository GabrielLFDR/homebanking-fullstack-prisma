import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
  const todosOsUsuarios = await prisma.usuario.findMany();
  const transacoes = await prisma.transacao.findMany();

  const resposta = {
    usuarios: todosOsUsuarios,
    transacoes: transacoes
  };

  return NextResponse.json(resposta);
}