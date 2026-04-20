"use server";

import { PrismaClient } from "@prisma/client";
import { redirect } from "next/navigation";
import{ cookies } from "next/headers";

const prisma = new PrismaClient();

export async function logar(formData) {
        const email = formData.get("email");
        const password = formData.get("password");

        const usuaro = await prisma.usuario.findFirst({
            where: {
                email: email,
                senha_hash: password
            }
        });
        if (usuaro) {
            console.log("Login bem-sucedido!");
            const cookieStore = await cookies();             
            cookieStore.set("userId", usuaro.id.toString(),{httpOnly: true, secure: true});
            redirect("/");
        } else {
            console.log("Credenciais inválidas.");
        }
    }