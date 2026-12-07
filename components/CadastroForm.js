
"use client";

import { useState } from "react";
import styles from "./CadastroForm.module.css";

import {
    normalizarNome,
    normalizarEmail
} from "../lib/normalizacao";

import { validarUsuario } from "../lib/validacao";

export default function CadastroForm() {

    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");

    const [erros, setErros] = useState({});
    const [mensagem, setMensagem] = useState("");
    const [enviando , setEnviando] = useState(false);

    async function capturarDados(event) {
        event.preventDefault();

        if (enviando) {
            return;
        }

        setMensagem("");

        const usuario = {
            nome: normalizarNome(nome),
            email: normalizarEmail(email),
            senha: senha
        };

        const errosValidacao = validarUsuario(usuario);

        setErros(errosValidacao);

        if (Object.keys(errosValidacao).length > 0) {
            setMensagem("Corrija os campos indicados.");
            return;
        }

        setNome(usuario.nome);
        setEmail(usuario.email);

        setEnviando(true);

        try {
            const resposta = await fetch("/api/usuarios", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(usuario)
            });

            const resultado = await resposta.json();
            
            if (!resposta.ok) {
                if (resposta.status === 400 || resposta.status === 409) {
                    setErros(resultado.erros ?? {});
                    setMensagem(resultado.mensagem);
                } else {
                    setMensagem("Não foi possível realizar o cadastro.");
                }

                return;
            }

            if (resposta.status !== 201 || resultado.sucesso !== true) {
                setMensagem("Resposta inesperada do servidor");
                return;
            }

            setMensagem(resultado.mensagem);

            setNome("");
            setEmail("");
            setSenha("");
            setErros({});

        } catch {
            setMensagem("Não foi possível comunicar com o servidor.");
        } finally {
            setEnviando(false);
        }
    }

    return (
        <form
            className={styles.form}
            method="post"
            onSubmit={capturarDados}
            noValidate
        >
            <h1>Mini Cadastro</h1>
            <p>Crie sua conta</p>

            <div className={styles.campo}>
                <label htmlFor="nome">Nome</label>

                <input
                    id="nome"
                    name="nome"
                    type="text"
                    placeholder="Digite seu nome"
                    autoComplete="name"
                    value={nome}
                    required
                    disabled={enviando}
                    onChange={(event) => setNome(event.target.value)}
                    aria-invalid={Boolean(erros.nome)}
                    aria-describedby={erros.nome ? "erro-nome" : undefined}
                />

                {erros.nome && (
                    <small id="erro-nome">
                        {erros.nome}
                    </small>
                )}
            </div>

            <div className={styles.campo}>
                <label htmlFor="email">E-mail</label>

                <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Digite seu e-mail"
                    autoComplete="email"
                    value={email}
                    required
                    disabled={enviando}
                    onChange={(event) => setEmail(event.target.value)}
                    aria-invalid={Boolean(erros.email)}
                    aria-describedby={erros.email ? "erro-email" : undefined}
                />

                {erros.email && (
                    <small id="erro-email">
                        {erros.email}
                    </small>
                )}
            </div>

            <div className={styles.campo}>
                <label htmlFor="senha">Senha</label>

                <input
                    id="senha"
                    name="senha"
                    type="password"
                    placeholder="Digite sua senha"
                    autoComplete="new-password"
                    value={senha}
                    required
                    disabled={enviando}
                    onChange={(event) => setSenha(event.target.value)}
                    aria-invalid={Boolean(erros.senha)}
                    aria-describedby={erros.senha ? "erro-senha" : undefined}
                />

                {erros.senha && (
                    <small id="erro-senha">
                        {erros.senha}
                    </small>
                )}
            </div>

            <button
                type="submit"
                className={styles.botao}
                disabled={enviando}
            >
                {enviando ? "Cadastrando..." : "Cadastrar"}
            </button>

            <p role="status">{mensagem}</p>

        </form>
    );
}
