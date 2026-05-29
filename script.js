let cargaTotal = 0;

function adicionarCarga(quantidade){
    const visor = document.querySelector('#peso-visor');
    const statusluz = document.querySelector('#status-luz');
        cargaTotal += quantidade;
        visor.textContent=cargaTotal;

//bloqueio: verifica se a carga vai ultrapassar os 200kg, se nao, continua normal
        if (cargaTotal + quantidade > 200) {
            statusluz.textContent = "ALERTA: Sobrecarga - bloqueado";
            statusluz.classList.add("alerta-perigo");
            return
        } 
        cargaTotal +=quantidade;
        visor.textContent = cargaTotal;


        if(cargaTotal > 200){
            statusluz.textContent = "ALERTA: SOBRECARGA!";
            statusluz.classList.add("alerta-perigo");
        }
}

function limparCarga(){
    const visor = document.querySelector('#peso-visor');
    const statusluz = document.querySelector('#stats-luz');

    cargaTotal = 0;
    visor.textContent = cargaTotal;
    statusluz.textContent("SISTEMA OK");
    statusluz.classList.remove("alerta-perigo");
}