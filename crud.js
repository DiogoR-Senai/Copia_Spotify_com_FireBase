import { db } from "./FirebaseConfig.js";
import { collection, addDoc, onSnapshot, deleteDoc, doc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const musicGrid = document.getElementById("music-grid");
const btnSalvar = document.getElementById("btnSalvar");
const player = document.getElementById("main-audio");
const btnMainPlay = document.getElementById("btn-main-play");
const playIcon = document.getElementById("play-icon");
const progressBar = document.getElementById("progress-bar");
const currentTimeEl = document.getElementById("current-time");
const durationTimeEl = document.getElementById("duration-time");

const musicCollection = collection(db, "musicas");

// LISTAR E SELECIONAR
onSnapshot(musicCollection, (snapshot) => {
    musicGrid.innerHTML = "";
    snapshot.forEach((docSnap) => {
        const item = docSnap.data();
        const id = docSnap.id;
        const card = document.createElement("div");
        card.className = "music-card-item";
        
        card.onclick = () => {
            document.getElementById("player-capa").src = item.capa || 'https://via.placeholder.com/50';
            document.getElementById("player-nome").innerText = item.nome;
            document.getElementById("player-artista").innerText = item.artista;
            player.src = item.audio;
            player.load();
            // Reset ícone e barra
            playIcon.className = "fa-solid fa-play";
            progressBar.value = 0;
        };

        card.innerHTML = `
            <img src="${item.capa || 'https://via.placeholder.com/150'}">
            <h4 style="margin-top:10px; font-size:14px;">${item.nome}</h4>
            <p style="color:gray; font-size:12px;">${item.artista}</p>
            <button onclick="event.stopPropagation(); window.del('${id}')" style="background:none; border:none; color:red; cursor:pointer; font-size:10px; margin-top:5px;">Excluir</button>
        `;
        musicGrid.appendChild(card);
    });
});

// PLAY/PAUSE
btnMainPlay.onclick = () => {
    if (!player.src) return;
    if (player.paused) {
        player.play().catch(() => alert("Link bloqueado pelo site de origem ou formato inválido. Use links diretos .mp3"));
        playIcon.className = "fa-solid fa-pause";
    } else {
        player.pause();
        playIcon.className = "fa-solid fa-play";
    }
};

// ATUALIZAR BARRA
player.ontimeupdate = () => {
    if (player.duration) {
        const progress = (player.currentTime / player.duration) * 100;
        progressBar.value = progress;

        const formatTime = (time) => {
            const min = Math.floor(time / 60);
            const sec = Math.floor(time % 60);
            return `${min}:${sec < 10 ? '0' + sec : sec}`;
        };

        currentTimeEl.innerText = formatTime(player.currentTime);
        durationTimeEl.innerText = formatTime(player.duration);
    }
};

// ARRASTAR BARRA
progressBar.oninput = () => {
    const seekTime = (progressBar.value / 100) * player.duration;
    player.currentTime = seekTime;
};

// SALVAR E DELETAR
btnSalvar.onclick = async () => {
    const nome = document.getElementById("nomeMusica").value;
    const artista = document.getElementById("artistaMusica").value;
    const capa = document.getElementById("urlCapa").value;
    const audio = document.getElementById("urlMusica").value;
    if (nome && artista && audio) {
        await addDoc(musicCollection, { nome, artista, capa, audio });
        document.querySelectorAll(".nav-add input").forEach(i => i.value = "");
    }
};

window.del = async (id) => {
    if(confirm("Excluir?")) await deleteDoc(doc(db, "musicas", id));
};