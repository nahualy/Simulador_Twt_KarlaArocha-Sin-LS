// Selectores
const formulario = document.querySelector('#formulario'); 
const listaTweets = document.querySelector('#lista-tweets');
const tweetInput = document.querySelector('#tweet');
const contador = document.querySelector('#contador');

// Estructura para almacenar los tweets
let tweets = [];

// Datos aleatorios para los tweets
const nombres = ['María García', 'Carlos López', 'Ana Martínez', 'Juan Rodríguez', 'Laura Sánchez', 'Pedro Gómez', 'Sofia Hernández', 'Miguel Díaz', 'Valentina Torres', 'Diego Morales'];
const usernames = ['@mariag', '@carlosl', '@anam', '@juanr', '@lauras', '@pedrog', '@sofiah', '@miguelD', '@valentinat', '@diegom'];
const avatars = [
    'https://i.pravatar.cc/150?img=1',
    'https://i.pravatar.cc/150?img=2',
    'https://i.pravatar.cc/150?img=3',
    'https://i.pravatar.cc/150?img=4',
    'https://i.pravatar.cc/150?img=5',
    'https://i.pravatar.cc/150?img=8',
    'https://i.pravatar.cc/150?img=9',
    'https://i.pravatar.cc/150?img=10',
    'https://i.pravatar.cc/150?img=11',
    'https://i.pravatar.cc/150?img=12'
];

// Eventos
eventListener();

function eventListener() {
    formulario.addEventListener('submit', agregarTweet);
    tweetInput.addEventListener('input', actualizarContador);
}

// Actualizar contador de caracteres
function actualizarContador() {
    const longitud = tweetInput.value.length;
    const restante = 280 - longitud;
    
    contador.textContent = `${longitud}/280`;
    
    // Cambiar color según la cantidad
    contador.classList.remove('warning', 'error');
    
    if (restante <= 20 && restante > 0) {
        contador.classList.add('warning');
    } else if (restante <= 0) {
        contador.classList.add('error');
    }
}

function agregarTweet(e) {
    e.preventDefault();

    const tweetText = tweetInput.value.trim();
    
    // Validación del tweet
    if (tweetText === '') {
        mostrarError('El tweet no puede estar vacío');
        return;
    }
    
    if (tweetText.length > 280) {
        mostrarError('El tweet no puede exceder los 280 caracteres');
        return;
    }

    // Datos aleatorios
    const randomIndex = Math.floor(Math.random() * nombres.length);
    
    const tweetObj = {
        id: Date.now(),
        tweet: tweetText,
        nombre: nombres[randomIndex],
        username: usernames[randomIndex],
        avatar: avatars[randomIndex],
        hora: new Date().toLocaleString(),
        likes: 0,
        retweets: 0,
        liked: false,
        retweeted: false
    };

    tweets = [...tweets, tweetObj];
    
    crearHTML();
    formulario.reset();
    actualizarContador();
}

// Muestra un error al usuario en pantalla
function mostrarError(mensaje) {
    const mensajeError = document.createElement('p');
    mensajeError.textContent = mensaje;
    mensajeError.classList.add('error');

    const formularioUI = document.querySelector('#formulario');
    formularioUI.appendChild(mensajeError);

    setTimeout(() => {
        mensajeError.remove();
    }, 3000);
}

function crearHTML() {
    limpiarHTML();

    if (tweets.length > 0) {
        tweets.forEach(tweet => {
            const tweetCard = document.createElement('div');
            tweetCard.classList.add('tweet-card');
            
            tweetCard.innerHTML = `
                <div class="tweet-header">
                    <img src="${tweet.avatar}" alt="Avatar" class="tweet-avatar">
                    <div class="tweet-user-info">
                        <span class="tweet-name">${tweet.nombre}</span>
                        <span class="tweet-username">${tweet.username}</span>
                    </div>
                    <span class="tweet-time">${tweet.hora}</span>
                </div>
                <div class="tweet-content">
                    ${tweet.tweet}
                </div>
                <div class="tweet-actions">
                    <button class="action-btn ${tweet.liked ? 'liked' : ''}" onclick="toggleLike(${tweet.id})">
                        <svg viewBox="0 0 24 24">
                            <path d="${tweet.liked ? 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z' : 'M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.56 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z'}"/>
                        </svg>
                        <span>${tweet.likes}</span>
                    </button>
                    
                    <button class="action-btn ${tweet.retweeted ? 'retweeted' : ''}" onclick="toggleRetweet(${tweet.id})">
                        <svg viewBox="0 0 24 24">
                            <path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/>
                        </svg>
                        <span>${tweet.retweets}</span>
                    </button>
                    
                    <button class="action-btn edit-btn" onclick="editarTweet(${tweet.id})">
                        <svg viewBox="0 0 24 24">
                            <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                        </svg>
                    </button>
                    
                    <button class="action-btn delete-btn" onclick="borrarTweet(${tweet.id})">
                        <svg viewBox="0 0 24 24">
                            <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                        </svg>
                    </button>
                </div>
            `;
            
            listaTweets.appendChild(tweetCard);
        });
    }
}

function limpiarHTML() {
    while(listaTweets.firstChild){
        listaTweets.removeChild(listaTweets.firstChild);
    }
}

// Toggle Like
function toggleLike(id) {
    const tweet = tweets.find(t => t.id === id);
    if (tweet) {
        tweet.liked = !tweet.liked;
        tweet.likes = tweet.liked ? tweet.likes + 1 : tweet.likes - 1;
        crearHTML();
    }
}

// Toggle Retweet
function toggleRetweet(id) {
    const tweet = tweets.find(t => t.id === id);
    if (tweet) {
        tweet.retweeted = !tweet.retweeted;
        tweet.retweets = tweet.retweeted ? tweet.retweets + 1 : tweet.retweets - 1;
        crearHTML();
    }
}

// Editar Tweet
function editarTweet(id) {
    const tweet = tweets.find(t => t.id === id);
    if (tweet) {
        const nuevoTexto = prompt('Edita tu tweet:', tweet.tweet);
        if (nuevoTexto !== null && nuevoTexto.trim() !== '' && nuevoTexto.length <= 280) {
            tweet.tweet = nuevoTexto.trim();
            crearHTML();
        } else if (nuevoTexto !== null) {
            mostrarError('El tweet no puede estar vacío o exceder 280 caracteres');
        }
    }
}

// Borrar Tweet
function borrarTweet(id) {
    tweets = tweets.filter(tweet => tweet.id !== id);
    crearHTML();
}