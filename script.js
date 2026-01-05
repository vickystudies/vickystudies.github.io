const materias = [
  { materia: "Matemática", topico: "Razões", tempo: "1h" },
  { materia: "Biologia", topico: "Evolução", tempo: "1h" },
  { materia: "História", topico: "Antiguidade", tempo: "1h" },
  { materia: "Química", topico: "Ligações", tempo: "1h" },
  { materia: "Física", topico: "Cinemática", tempo: "1h" },
  { materia: "Geografia", topico: "Globalização", tempo: "1h" },
  { materia: "Literatura", topico: "Modernismo", tempo: "1h" }
];

document.getElementById("gerar").onclick = () => {
  let indice = 0;

  document.querySelectorAll(".dia .cards").forEach(coluna => {
    coluna.innerHTML = "";

    for (let i = 0; i < 3; i++) {
      if (!materias[indice]) break;

      const m = materias[indice];
      coluna.innerHTML += `
        <div class="card">
          <input type="checkbox">
          <strong>${m.materia}</strong>
          <small>${m.topico}</small>
          <small>${m.tempo}</small>
        </div>
      `;

      indice++;
    }
  });
};
