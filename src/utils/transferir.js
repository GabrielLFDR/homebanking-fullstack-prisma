"use server";

import { PrismaClient } from '@prisma/client';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

const prisma = new PrismaClient();

export async function trasferir(formData) {
    const cookieStore = await cookies();
    const usuarioId = cookieStore.get("userId")?.value;
    if (!usuarioId) {
        redirect("/login");
    }
    const usuario = await prisma.usuario.findUnique({
        where: {
            id: Number(usuarioId)
        }
    });

    const contaDestinatario = formData.get("destinatario");
    const valor = parseFloat(formData.get("valor"));

    if (isNaN(valor) || valor <= 0) {
        console.log("Valor inválido para transferência.");
        return;
    }
    if (usuario.saldo < valor) {
        console.log("Saldo insuficiente para a transferência.");
        return;
    }
    const destinatarioUsuario = await prisma.usuario.findFirst({
        where: {
            email: contaDestinatario
        }
    });
    if (!destinatarioUsuario) {
        console.log("Destinatário não encontrado.");
        return;
    }

    await prisma.$transaction(async (tx) => {
        await tx.usuario.update({
            where: { id: Number(usuarioId) },
            data: { saldo: { decrement: valor } }
        });
        await tx.usuario.update({
            where: { id: Number(destinatarioUsuario.id) },
            data: { saldo: { increment: valor } }
        });
        await tx.transacao.create({
            data: {
                valor: valor,
                conta_origem_id: Number(usuarioId),
                conta_destino_id: Number(destinatarioUsuario.id)
            }
        });

    });
    console.log("Transferência realizada com sucesso!");
    revalidatePath("/");
}