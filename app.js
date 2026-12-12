'use strict';
const key = 'la-misma-pagina-v1';
const find = id => document.getElementById(id);
let credits = [];
function save(next) {
  try {
    localStorage.setItem(key, JSON.stringify(next));
    credits = next;
    render();
    find('status').textContent = 'Cambios guardados en este navegador.';
    return true;
  } catch {
    find('status').textContent = 'No se pudo guardar. Revisá el almacenamiento del navegador.';
    return false;
  }
}
function edit(index, changes) {
  return save(credits.map((credit, i) => i === index ? {...credit, ...changes} : credit));
}
function button(label, action) {
  const element = document.createElement('button');
  element.textContent = label;
  element.onclick = action;
  return element;
}
function render() {
  const list = find('list');
  list.replaceChildren();
  const approved = credits.filter(credit => credit.approved).length;
  find('count').textContent = credits.length ? approved + ' de ' + credits.length + ' aprobados.' : 'Todavía no agregaste participantes.';
  find('download').disabled = !credits.length || approved !== credits.length;
  credits.forEach((credit, index) => {
    const item = document.createElement('li');
    const title = document.createElement('strong');
    title.textContent = credit.name + ' — ' + credit.role;
    const state = document.createElement('small');
    state.textContent = credit.approved ? 'Aprobado' : 'Pendiente de aprobación';
    const actions = document.createElement('div');
    actions.className = 'actions';
    actions.append(button('Editar', () => {
      const name = prompt('Nombre en pantalla', credit.name)?.trim();
      if (!name) return;
      const role = prompt('Rol', credit.role)?.trim();
      if (role && (name !== credit.name || role !== credit.role)) edit(index, {name, role, approved:false, token:null});
    }));
    if (!credit.approved) actions.append(button('Aprobar mi crédito', () => edit(index, {approved:true})));
    if (!credit.approved && /^https?:$/.test(location.protocol)) {
      actions.append(button('Compartir revisión', () => {
        const token = credit.token || newToken();
        if (!credit.token && !edit(index, {token})) return;
        prompt('Copiá y enviá este enlace personal al participante.', invitation(credit, token, location.href));
      }));
      if (credit.token) actions.append(button('Registrar código', () => {
        const code = prompt('Pegá el código que te devolvió el participante.');
        if (code === null) return;
        if (acceptsApproval(credit, code)) edit(index, {approved:true, token:null});
        else find('status').textContent = 'Ese código no corresponde a la versión actual de este crédito.';
      }));
    }
    actions.append(button('Quitar', () => {
      if (confirm('¿Quitar este crédito?')) save(credits.filter((_, i) => i !== index));
    }));
    item.append(title, state, actions);
    list.append(item);
  });
}
find('add').onsubmit = event => {
  event.preventDefault();
  const name = find('person').value.trim();
  const role = find('role').value.trim();
  if (name && role && save([...credits, {name, role, approved:false}])) find('add').reset();
};
find('download').onclick = () => {
  const content = credits.map(credit => credit.name + ' — ' + credit.role).join('\r\n');
  const url = URL.createObjectURL(new Blob([content], {type:'text/plain;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'creditos.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
try {
  const stored = JSON.parse(localStorage.getItem(key) || '[]');
  if (!Array.isArray(stored) || !stored.every(c => c && typeof c.name === 'string' && typeof c.role === 'string' && typeof c.approved === 'boolean')) throw Error();
  credits = stored;
  render();
} catch {
  find('add').querySelector('button').disabled = true;
  find('status').textContent = 'No se pudieron leer los créditos guardados. Probá con otro perfil del navegador.';
}
