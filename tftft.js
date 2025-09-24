const opcionesTexto = opcionesToString(s.opciones);

tr.innerHTML = `
  <td>${s.fecha}</td>
  <td>${s.headshots}</td>
  <td>${s.disparos}</td>
  <td>${pctHS}%</td>
  <td>${s.kills}</td>
  <td>${ratioHK}</td>
  <td>${s.prioridad}</td>
  <td>${s.notas || ""}</td>
  <td>${opcionesTexto}</td>
`;