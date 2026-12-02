import {
    normalizarNome,
    normalizarEmail
} from "../../../lib/normalizacao";

import {
    validarUsuario
} from "../../../lib/validacao";

function criarResposta(
    status,
    sucesso,
    codigo,
    mensagem,
    erros = {}
) {
    return Response.json({
        sucesso,
        codigo,
        mensagem,
        erros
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

        return criarResposta(
            200,
            true,
            "DADOS_VALIDADOS",
            "Dados validados com sucesso!"
        );
    } catch {
        return criarResposta(
            500,
            false,
            "ERRO_INTERNO",
            "Erro interno do servidor."
        );
    }
}