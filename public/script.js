const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');

loginForm?.addEventListener('submit', async e=>{
    e.preventDefault();
    const username = document.getElementById('loginUser').value;
    const password = document.getElementById('loginPass').value;
    const res = await fetch('/usuarios/login',{method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({username,password})});
    const data = await res.json();
    if(data.token) {
        localStorage.setItem('token', data.token);
        window.location.href = 'dashboard.html';
    } else alert(data.error);
});

registerForm?.addEventListener('submit', async e=>{
    e.preventDefault();
    const username = document.getElementById('regUser').value;
    const password = document.getElementById('regPass').value;
    const res = await fetch('/usuarios/register',{method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({username,password})});
    const data = await res.json();
    alert(data.msg || data.error);
});

// Dashboard
const form = document.getElementById('formVehiculo');
form?.addEventListener('submit', async e=>{
    e.preventDefault();
    const placa = document.getElementById('placa').value;
    const tipo = document.getElementById('tipo').value;
    await fetch('vehiculos',{method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({placa,tipo_vehiculo: tipo})});
    cargarTabla();
});

async function cargarTabla(){
    const res = await fetch('/vehiculos');
    const vehiculos = await res.json();
    const tabla = document.getElementById('tablaVehiculos');
    tabla.innerHTML='<tr><th>ID</th><th>Placa</th><th>Tipo</th><th>Entrada</th><th>Salida</th><th>Tarifa</th><th>Acción</th></tr>';
    vehiculos.forEach(v=>{
        const row=tabla.insertRow();
        row.innerHTML=`<td>${v.id}</td><td>${v.placa}</td><td>${v.tipo_vehiculo}</td><td>${v.hora_entrada}</td><td>${v.hora_salida||''}</td><td>${v.tarifa||''}</td>
        <td><button onclick="registrarSalida(${v.id})">Salida</button>
        <button onclick="borrarVehiculo(${v.id})" class="btn btn-danger btn-sm">Eliminar</button>
        </td>`;
    });
}
async function borrarVehiculo(id) {
    if(!confirm('¿Deseas eliminar este vehículo?')) return;
    await fetch(`/vehiculos/${id}`, { method: 'DELETE' });
    cargarTabla();
}
async function registrarSalida(id){
    await fetch(`/vehiculos/salida/${id}`,{method:'PUT'});
    cargarTabla();
}

cargarTabla();
