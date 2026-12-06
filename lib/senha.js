import argon2 from "argon2";

export async function gerarHashSenha(senha) {
    return await argon2.hash(senha, {
        type: argon2.argon2id,
        memoryCost: 19456,
        timeCost: 2,
        parallelism: 1
    });
}