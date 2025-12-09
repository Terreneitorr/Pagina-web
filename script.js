const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=9';
const PHOTOS_URL = 'https://jsonplaceholder.typicode.com/photos?_limit=9';
const COMMENTS_URL = 'https://jsonplaceholder.typicode.com/comments?_limit=5';

const cardsGrid = document.getElementById('cardsGrid');
const commentsList = document.getElementById('commentsList');
const exploreBtn = document.getElementById('exploreBtn');
const yearEl = document.getElementById('year');

yearEl.textContent = new Date().getFullYear();

document.addEventListener('DOMContentLoaded', cargarContenido);

exploreBtn.addEventListener('click', () => {
  document.getElementById('recetasSection').scrollIntoView({ behavior: 'smooth' });
});

async function cargarContenido() {
  try {
    const [posts, fotos, comentarios] = await Promise.all([
      fetch(POSTS_URL).then(r => r.json()),
      fetch(PHOTOS_URL).then(r => r.json()),
      fetch(COMMENTS_URL).then(r => r.json())
    ]);

    mostrarRecetas(posts, fotos);
    mostrarComentarios(comentarios);
  } catch (error) {
    console.error('Error al cargar datos:', error);
    cardsGrid.innerHTML = '<p>No se pudieron cargar las recetas :< </p>';
  }
}

function mostrarRecetas(posts, fotos) {
  cardsGrid.innerHTML = ''; 

  posts.forEach((post, i) => {
    const foto = fotos[i]?.url || `https://picsum.photos/seed/${post.id}/400/300`;

    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <div class="img" style="background-image:url('${foto}');"></div>
      <div class="card-body">
        <h3>${recortarTexto(post.title, 40)}</h3>
        <p>${recortarTexto(post.body, 80)}</p>
        <div class="card-actions">
          <button class="btn primary">Ver receta</button>
          <button class="small-btn">Ver comentarios</button>
        </div>
      </div>
    `;
    
    const [verRecetaBtn, verComentariosBtn] = card.querySelectorAll('button');
    verRecetaBtn.addEventListener('click', () => abrirDetalle(post, foto));
    verComentariosBtn.addEventListener('click', irAComentarios);

    cardsGrid.appendChild(card);
  });
}

function mostrarComentarios(comentarios) {
  commentsList.innerHTML = '';

  comentarios.forEach(c => {
    const comentario = document.createElement('div');
    comentario.className = 'comment';
    comentario.innerHTML = `
      <div class="avatar">${c.email.charAt(0).toUpperCase()}</div>
      <div>
        <strong>${recortarTexto(c.name, 35)}</strong>
        <div style="color:#777; font-size:13px;">${c.email}</div>
        <p>${recortarTexto(c.body, 150)}</p>
      </div>
    `;
    commentsList.appendChild(comentario);
  });
}

function recortarTexto(texto, limite) {
  return texto.length > limite ? texto.slice(0, limite) + '…' : texto;
}

function irAComentarios() {
  document.getElementById('comentariosSection').scrollIntoView({ behavior: 'smooth' });
}

function abrirDetalle(post, foto) {
  const nuevaVentana = window.open('', '_blank', 'width=800,height=600');
  nuevaVentana.document.write(`
    <html>
    <head><title>${post.title}</title></head>
    <body style="font-family:Arial; padding:20px;">
      <h1>${post.title}</h1>
      <img src="${foto}" alt="Foto de receta" style="max-width:100%; border-radius:10px;">
      <p>${post.body}</p>
    </body>
    </html>
  `);
  nuevaVentana.document.close();
}

document.querySelectorAll('.main-nav a').forEach(enlace => {
  enlace.addEventListener('click', e => {
    e.preventDefault(); 

    const texto = enlace.textContent.toLowerCase();

    if (texto.includes('inicio')) {
      document.querySelector('.hero').scrollIntoView({ behavior: 'smooth' });
    } else if (texto.includes('recetas')) {
      document.getElementById('recetasSection').scrollIntoView({ behavior: 'smooth' });
    } else if (texto.includes('contacto')) {
      document.getElementById('comentariosSection').scrollIntoView({ behavior: 'smooth' });
    }
  });
});
