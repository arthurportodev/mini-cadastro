import {
    normalizarNome,
    normalizarEmail
} from "../../../lib/normalizacao";

import {
    validarUsuario
} from "../../../lib/validacao";

export async function POST(request) {
    let dados;

    try {
        dados = await request.json();
    } catch {
        return Response.json({
            mensagem: "JSON inválido."
        }, {
            status: 400
        });
    }

    if (
        dados === null ||
        typeof dados !== "object" ||
        Array.isArray(dados)
    ) {
        return Response.json({
            mensagem: "Formato dos dados inválido."
        }, {
            status: 400
        });
    }

    const usuario = {
        nome: normalizarNome(dados.nome),
        email: normalizarEmail(dados.email),
        senha: dados.senha
    };

    const erros = validarUsuario(usuario);

    if (Object.keys(erros).length > 0) {
        return Response.json({
            mensagem: "Dados inválidos.",
            erros: erros
        }, {
            status: 400
        });
    }

    return Response.json({
        mensagem: "Dados validados com sucesso!"
    }, {
        status: 200
    });
       
}