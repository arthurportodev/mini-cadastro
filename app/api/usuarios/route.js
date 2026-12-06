import {
    normalizarNome,
    normalizarEmail
} from "../../../lib/normalizacao";

import {
    validarUsuario
} from "../../../lib/validacao";

import {
    gerarHashSenha
} from "../../../lib/senha";

import prisma from "../../../lib/prisma";

import {
    Prisma
} from "../../../generated/prisma/client";

export const runtime = "nodejs";

function criarResposta(
    status,
    sucesso,
    codigo,
    mensagem,
    erros = {},
    dados = null
) {
    return Response.json({
        sucesso,
        codigo,
        mensagem,
        erros,
        dados
    }, {
        status
    });
}

export async function POST(request) {

    try {

        let dados;

        try {

            dados = await request.json();

        } catch (erro) {

            if (erro instanceof SyntaxError) {
                return criarResposta(
                    400,
                    false,
                    "JSON_INVALIDO",
                    "JSON inválido."
                );
            }

            throw erro;
        }

        if (
            dados === null ||
            typeof dados !== "object" ||
            Array.isArray(dados)
        ) {
            return criarResposta(
                400,
                false,
                "FORMATO_INVALIDO",
                "Formato dos dados inválido."
            );
        }

        const usuario = {
            nome: normalizarNome(dados.nome),
            email: normalizarEmail(dados.email),
            senha: dados.senha
        };

        const erros = validarUsuario(usuario);

        if (Object.keys(erros).length > 0) {
            return criarResposta(
                400,
                false,
                "DADOS_INVALIDOS",
                "Dados inválidos.",
                erros
            );
        }

        const senhaHash = await gerarHashSenha(
            usuario.senha
        );

        const usuarioCriado = await prisma.usuario.create({
            data: {
                nome: usuario.nome,
                email: usuario.email,
                senhaHash: senhaHash
            },
            select: {
                id: true,
                nome: true,
                email: true
            }
        });

        return criarResposta(
            201,
            true,
            "USUARIO_CRIADO",
            "Usuário cadastrado com sucesso!",
            {},
            usuarioCriado
        );

    } catch (erro) {

        if (
            erro instanceof Prisma.PrismaClientKnownRequestError &&
            erro.code === "P2002"
        ) {
            return criarResposta(
                409,
                false,
                "EMAIL_DUPLICADO",
                "Este e-mail já está cadastrado.",
                {
                    email: "Este e-mail já está cadastrado."
                }
            );
        }

        return criarResposta(
            500,
            false,
            "ERRO_INTERNO",
            "Erro interno do servidor."
        );

    }

}