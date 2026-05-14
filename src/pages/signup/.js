import React, { useState } from "react";
import { Link } from "react-router-dom";

function Cadastro() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  function handleCadastro(e) {
    e.preventDefault();

 
    console.log("Cadastro:", { nome, email, senha });
    alert("Cadastro realizado com sucesso!");
  }

  return (
    <div>
      <h2>Página de Cadastro</h2>

      <form onSubmit={handleCadastro}>
        <input
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <br />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}s
        />

        <br />

        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />

        <br />

        <button type="submit">Cadastrar</button>
      </form>

      <p>
        Já tem conta? <Link to="/">Fazer login</Link>
      </p>
    </div>
  );
}

export default App;