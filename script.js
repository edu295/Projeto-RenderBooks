document.addEventListener('DOMContentLoaded', () => {
  // Elementos do DOM
  const btnTema = document.getElementById('btnTema');
  const btnAumentar = document.getElementById('btnAumentarFonte');
  const btnDiminuir = document.getElementById('btnDiminuirFonte');
  const btnCalcular = document.getElementById('btnCalcular');
  const inputQtd = document.getElementById('qtdLivros');
  const divResultado = document.getElementById('resultado');
  const textoResultado = document.getElementById('textoResultado');
  const btnsDownload = document.querySelectorAll('.btn-download-action');
  const btnsComprar = document.querySelectorAll('.book-card .btn-luxury');

  // Elementos do Modal Leitor
  const modalPreview = document.getElementById('modalPreview');
  const closeModal = document.getElementById('closeModal');
  const modalTitle = document.getElementById('modalTitle');
  const readerContent = document.getElementById('readerContent');
  const pageCounter = document.getElementById('pageCounter');
  const btnPrevPage = document.getElementById('btnPrevPage');
  const btnNextPage = document.getElementById('btnNextPage');
  const btnsPreview = document.querySelectorAll('.btn-preview');
  const books3D = document.querySelectorAll('.book');

  // Estado da Aplicação
  let tamanhoFonte = 16;
  let currentBookId = null;
  let currentPageIndex = 0;
  let carrinhoTotal = 0;
  let itensComprados = 0;

  // Acervo de Pré-visualização
  const bookPreviews = {
    "1": {
      title: "Duna — Edição de Luxo",
      pages: [
        "<strong>Capítulo I</strong><br><br>Um começo é a época de se tomar os cuidados mais delicados para que os balanços fiquem em perfeito equilíbrio...",
        "<strong>Arrakis</strong><br><br>Para compreender o jovem Paul Atreides, é preciso entender primeiro o planeta Arrakis: um mundo desértico e impiedoso...",
        "<strong>A Especiaria</strong><br><br>A especiaria Melange é a substância mais preciosa de todo o universo conhecido. Sem ela, a navegação dobra o espaço...",
        "<strong>O Destino</strong><br><br>O Duque Leto sabia que aceitar Arrakis era uma armadilha, mas recusar a ordem imperial significaria a ruína."
      ]
    },
    "2": {
      title: "Dom Casmurro",
      pages: [
        "<strong>Capítulo I</strong><br><br>Uma noite destas, vindo da cidade para o Engenho Novo, encontrei no trem da Central um rapaz aqui do bairro...",
        "<strong>O Apelido</strong><br><br>Ele recitou-me versos. No dia seguinte deu-me a alcunha de 'Dom Casmurro'. O apelido pegou...",
        "<strong>Capitu</strong><br><br>Falemos de Capitu. Olhos de circo, olhos de ressaca, oblíquos e dissimulados...",
        "<strong>A Dúvida</strong><br><br>A imaginação de Bentinho constrói e destrói certezas sobre a fidelidade e o passado."
      ]
    },
    "3": {
      title: "Teoria do Render & Cor",
      pages: [
        "<strong>Luz & Fótons</strong><br><br>A luz é o elemento fundamental de qualquer composição visual. Compreender a interação de fótons é vital...",
        "<strong>Propriedades</strong><br><br>A reflexão especular e difusa determinam a rugosidade (Roughness) de um material tridimensional...",
        "<strong>Sistemas de Cor</strong><br><br>A teoria das cores primárias em sistemas aditivos (RGB) e subtrativos (CMYK) rege a criação gráfica digital...",
        "<strong>Ray Tracing</strong><br><br>Ao aplicar Ray Tracing em tempo real, calculamos múltiplos rebatimentos para simular iluminação global."
      ]
    }
  };

  // Funções do Modal Leitor
  function openPreview(bookId) {
    if (!bookPreviews[bookId]) return;
    currentBookId = bookId;
    currentPageIndex = 0;
    updateReader();
    modalPreview?.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closePreviewModal() {
    modalPreview?.classList.add('hidden');
    document.body.style.overflow = '';
  }

  function updateReader() {
    const book = bookPreviews[currentBookId];
    if (!book || !readerContent || !modalTitle || !pageCounter) return;

    modalTitle.textContent = book.title;
    readerContent.innerHTML = book.pages[currentPageIndex];
    readerContent.scrollTop = 0;
    pageCounter.textContent = `Página ${currentPageIndex + 1} de ${book.pages.length}`;
    
    if (btnPrevPage && btnNextPage) {
      btnPrevPage.disabled = currentPageIndex === 0;
      btnNextPage.disabled = currentPageIndex === book.pages.length - 1;
      btnPrevPage.style.opacity = currentPageIndex === 0 ? "0.4" : "1";
      btnNextPage.style.opacity = currentPageIndex === book.pages.length - 1 ? "0.4" : "1";
    }
  }

  // Eventos para Abrir o Leitor
  btnsPreview.forEach(btn => {
    btn.addEventListener('click', () => {
      const bookId = btn.getAttribute('data-book-id');
      if (bookId) openPreview(bookId);
    });
  });

  books3D.forEach((book, index) => {
    book.addEventListener('click', () => openPreview(String(index + 1)));
  });

  // Navegação do Leitor
  btnPrevPage?.addEventListener('click', () => {
    if (currentBookId && currentPageIndex > 0) {
      currentPageIndex--;
      updateReader();
    }
  });

  btnNextPage?.addEventListener('click', () => {
    const book = bookPreviews[currentBookId];
    if (book && currentPageIndex < book.pages.length - 1) {
      currentPageIndex++;
      updateReader();
    }
  });

  closeModal?.addEventListener('click', closePreviewModal);

  window.addEventListener('click', (e) => {
    if (e.target === modalPreview) closePreviewModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modalPreview?.classList.contains('hidden')) {
      closePreviewModal();
    }
  });

  // Carrinho e Compras
  btnsComprar.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.book-card');
      if (!card) return;

      const precoTexto = card.querySelector('.price')?.textContent || '0';
      const precoLimpo = precoTexto.replace(/[^\d,]/g, '').replace(',', '.');
      const precoValor = parseFloat(precoLimpo) || 0;
      const titulo = card.querySelector('h3')?.textContent || 'Obra Literária';

      carrinhoTotal += precoValor;
      itensComprados += 1;

      if (divResultado && textoResultado) {
        divResultado.classList.remove('hidden');
        textoResultado.innerHTML = `
          🛒 <strong>Item Adicionado:</strong> ${titulo}<br>
          📚 <strong>Quantidade de Livros:</strong> ${itensComprados}<br>
          💰 <strong>Total da Compra:</strong> R$ ${carrinhoTotal.toFixed(2).replace('.', ',')}
        `;
        divResultado.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });

  // Simulador de Frete
  btnCalcular?.addEventListener('click', () => {
    const quantidade = parseInt(inputQtd?.value, 10);
    const precoBase = 99.90;

    if (isNaN(quantidade) || quantidade <= 0) {
      alert("Por favor, insira uma quantidade válida.");
      return;
    }

    const desconto = quantidade >= 4 ? 0.20 : (quantidade >= 2 ? 0.10 : 0);
    const totalBruto = quantidade * precoBase;
    const totalComDesconto = totalBruto * (1 - desconto);
    const frete = quantidade >= 3 ? 0 : 15.00;

    if (divResultado && textoResultado) {
      textoResultado.innerHTML = `
        Simulação para <strong>${quantidade} exemplar(es)</strong>:<br>
        • Desconto: <strong>${desconto * 100}%</strong><br>
        • Frete: <strong>${frete === 0 ? 'GRÁTIS' : 'R$ ' + frete.toFixed(2).replace('.', ',')}</strong><br>
        • Valor Final Estimado: <strong>R$ ${(totalComDesconto + frete).toFixed(2).replace('.', ',')}</strong>
      `;
      divResultado.classList.remove('hidden');
    }
  });

  // Controles de Acessibilidade
  btnAumentar?.addEventListener('click', () => {
    if (tamanhoFonte < 22) {
      tamanhoFonte += 2;
      document.documentElement.style.fontSize = `${(tamanhoFonte / 16) * 100}%`;
    }
  });

  btnDiminuir?.addEventListener('click', () => {
    if (tamanhoFonte > 12) {
      tamanhoFonte -= 2;
      document.documentElement.style.fontSize = `${(tamanhoFonte / 16) * 100}%`;
    }
  });

  btnTema?.addEventListener('click', () => {
    const isLight = document.body.classList.toggle('light-mode');
    btnTema.textContent = isLight ? '☀️ Modo Claro' : '🌙 Modo Escuro';
  });

  btnsDownload.forEach((btn) => {
    btn.addEventListener('click', () => {
      alert("🎓 Download iniciado via Licença Estudantil de Domínio Público!");
    });
  });
});