<!-- Opciones (solo etiquetas de entrenamiento / registro) -->
<div class="card">
  <h2>Opciones de Entrenamiento / Seguridad (solo registro)</h2>
  <div style="display:flex;gap:12px;flex-wrap:wrap;">
    <label><input type="checkbox" id="opt_AntiBan"> AntiBan</label>
    <label><input type="checkbox" id="opt_CleanLogs"> CleanLogs</label>
    <label><input type="checkbox" id="opt_FakeScreen"> Fake Screen</label>
    <label><input type="checkbox" id="opt_NewIP"> NewIP</label>
    <label><input type="checkbox" id="opt_NewMEC"> NewMEC</label>
    <label><input type="checkbox" id="opt_CleanDate"> CleanDate</label>
    <label><input type="checkbox" id="opt_ExtraProtect"> ExtraProtect</label>
  </div>

  <div style="margin-top:8px;">
    <button id="setPinBtn">Configurar PIN (proteger app)</button>
    <button id="unlockBtn" style="display:none">Desbloquear</button>
    <span id="pinStatus" style="margin-left:8px;color:#666"></span>
  </div>
</div>