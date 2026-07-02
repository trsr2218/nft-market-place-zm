/* ============================================================
   DAGGER'S WORLD — App
   ============================================================ */

/* ── Artwork Data ────────────────────────────────────────── */
const ARTWORKS = [
  {
    id: 1, edition: '#001',
    title: 'The Gathering',
    description: 'A convergence of faces — identity, community, and the beauty of expression. Dense ink linework with a moon overhead and paint dripping from the crowd.',
    file: 'ASSETS/photo_2026-06-21_12-52-21.jpg',
    status: 'available', price: null,
    tags: ['Illustration', 'Ink', 'Portrait', 'Crowd'],
  },
  {
    id: 2, edition: '#002',
    title: 'Spark',
    description: 'Hands at the edge of ignition — a blade and a lighter captured in precise pencil. The moment before fire.',
    file: 'ASSETS/photo_2026-06-21_12-52-22.jpg',
    status: 'available', price: null,
    tags: ['Pencil', 'Still Life', 'Tension'],
  },
  {
    id: 3, edition: '#003',
    title: 'Spark II',
    description: 'A second study of the same hands and flame — a variation in shadow and stillness.',
    file: 'ASSETS/photo_2026-06-21_12-52-22 (2).jpg',
    status: 'available', price: null,
    tags: ['Pencil', 'Study'],
  },
  {
    id: 4, edition: '#004',
    title: "Elder's Load",
    description: 'An elderly woman carries a piano on her back — burden, music, and resilience. Bold ink with yellow and blue accents that sing against the black lines.',
    file: 'ASSETS/photo_2026-06-21_12-52-23.jpg',
    status: 'available', price: null,
    tags: ['Ink', 'Color', 'Portrait', 'Music'],
  },
  {
    id: 5, edition: '#005',
    title: "Elder's Load II",
    description: 'A refined second take — the same weight, the same dignity, tighter linework.',
    file: 'ASSETS/photo_2026-06-21_12-52-23 (2).jpg',
    status: 'available', price: null,
    tags: ['Ink', 'Portrait'],
  },
  {
    id: 6, edition: '#006',
    title: 'Night Drive',
    description: 'A cinematic three-panel storyboard — driver and passenger, rearview mirror, a weapon. Narrative tension built through framing alone.',
    file: 'ASSETS/photo_2026-06-21_12-52-24.jpg',
    status: 'available', price: null,
    tags: ['Storyboard', 'Pencil', 'Narrative'],
  },
  {
    id: 7, edition: '#007',
    title: 'Night Drive II',
    description: 'Continuation of the Night Drive sequence — deeper into the scene, closer to the edge.',
    file: 'ASSETS/photo_2026-06-21_12-52-24 (2).jpg',
    status: 'available', price: null,
    tags: ['Storyboard', 'Pencil'],
  },
  {
    id: 8, edition: '#008',
    title: 'Ba Last #003',
    description: 'Foresight Comics presents Ba Last, issue 003. Zambia, 2020. Story, Art & Script by Jarell Thompson. Digital colors & lettering by Mwelwa Musonko. Sharp social satire in full color.',
    file: 'ASSETS/photo_2026-06-21_12-52-25.jpg',
    status: 'available', price: null,
    tags: ['Comics', 'Color', 'Zambia', 'Social Commentary'],
  },
  {
    id: 9, edition: '#009',
    title: 'Ba Last — Interior I',
    description: 'Interior pages from the Ba Last arc — biting commentary on politics, corruption, and everyday Zambian life.',
    file: 'ASSETS/photo_2026-06-21_12-52-25 (2).jpg',
    status: 'available', price: null,
    tags: ['Comics', 'Color'],
  },
  {
    id: 10, edition: '#010',
    title: 'Ba Last — Interior II',
    description: 'Further pages from Ba Last — the story deepens, the satire sharpens.',
    file: 'ASSETS/photo_2026-06-21_12-52-25 (3).jpg',
    status: 'available', price: null,
    tags: ['Comics'],
  },
  {
    id: 11, edition: '#011',
    title: 'The Grin',
    description: 'A villain\'s wide grin on canvas — expressive ink portrait, all wild hair and teeth. Signed JT \'18.',
    file: 'ASSETS/photo_2026-06-21_12-52-26.jpg',
    status: 'available', price: null,
    tags: ['Ink', 'Portrait', 'Canvas', 'Character'],
  },
  {
    id: 12, edition: '#012',
    title: 'The Grin II',
    description: 'A second take on the grinning face — wider, deeper, more unhinged. More shadow in the eyes.',
    file: 'ASSETS/photo_2026-06-21_12-52-26 (2).jpg',
    status: 'available', price: null,
    tags: ['Ink', 'Portrait'],
  },
  {
    id: 13, edition: '#013',
    title: 'Two Faces',
    description: 'A man and the creature living in his dreads — identity fractured, personality split. Ink with watercolor wash in brown, blue, and pink.',
    file: 'ASSETS/photo_2026-06-21_12-52-27.jpg',
    status: 'available', price: null,
    tags: ['Ink', 'Watercolor', 'Duality', 'Character'],
  },
  {
    id: 14, edition: '#014',
    title: 'Two Faces II',
    description: 'A further exploration of the duality theme — man and monster sharing the same skull.',
    file: 'ASSETS/photo_2026-06-21_12-52-27 (2).jpg',
    status: 'available', price: null,
    tags: ['Ink'],
  },
  {
    id: 15, edition: '#015',
    title: 'ZNBC Chaos',
    description: 'A dense, layered illustration — cartoon characters, TV media, Zambian culture, and pop iconography collide in organized chaos. ZNBC · Multichoice.',
    file: 'ASSETS/photo_2026-06-21_12-52-28.jpg',
    status: 'available', price: null,
    tags: ['Illustration', 'Ink', 'Zambia', 'Cartoon', 'Media'],
  },
  {
    id: 16, edition: '#016',
    title: 'ZNBC Chaos II',
    description: 'A second view into the ZNBC universe — even more characters, more detail packed into every corner.',
    file: 'ASSETS/photo_2026-06-21_12-52-28 (2).jpg',
    status: 'available', price: null,
    tags: ['Illustration', 'Ink'],
  },
];

/* ── State ───────────────────────────────────────────────── */
const state = {
  provider: null,
  signer: null,
  address: null,
  artworks: ARTWORKS.map(a => ({ ...a })),
  filter: 'all',
  mintFile: null,
  mintPreviewUrl: null,
};

/* ── DOM Refs ────────────────────────────────────────────── */
const $ = id => document.getElementById(id);

/* ── Init ────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  renderGallery();
  bindWallet();
  bindMintForm();
  bindFilters();
  bindMobileMenu();
  bindModal();
  bindUploadZone();
  bindPreviewLiveUpdate();

  /* Restore wallet if already connected */
  if (window.ethereum?.selectedAddress) {
    connectWallet(true);
  }
});

/* ── Gallery ─────────────────────────────────────────────── */
function renderGallery() {
  const grid   = $('galleryGrid');
  const filtered = state.artworks.filter(
    a => state.filter === 'all' || a.status === state.filter
  );

  grid.innerHTML = filtered.length === 0
    ? `<p style="color:var(--grey);grid-column:1/-1;text-align:center;padding:3rem 0">No artworks match this filter.</p>`
    : filtered.map(a => cardHTML(a)).join('');

  /* Attach click handlers */
  grid.querySelectorAll('.nft-card').forEach(card => {
    const id = Number(card.dataset.id);
    card.addEventListener('click',   () => openModal(id));
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(id); } });
  });
}

function cardHTML(a) {
  const statusIcon = { available: '◆', minted: '✓', listed: '◈' }[a.status];
  const statusLabel = { available: 'Available', minted: 'Minted', listed: 'Listed' }[a.status];
  const priceDisplay = a.price ? `${a.price} MATIC` : '— MATIC';

  return `
  <article
    class="nft-card"
    data-id="${a.id}"
    role="listitem"
    tabindex="0"
    aria-label="${a.title} ${a.edition} — ${statusLabel}. Price: ${priceDisplay}. Press Enter to view details."
  >
    <div class="nft-card-image-wrap">
      <img
        class="nft-card-image"
        src="${a.file}"
        alt="${a.title} — original artwork by Jarell Thompson"
        loading="lazy"
      />
      <span class="nft-card-edition" aria-label="Edition ${a.edition}">${a.edition}</span>
    </div>
    <div class="nft-card-body">
      <span class="nft-card-collection">DAGGER'S WORLD</span>
      <h3 class="nft-card-title">${a.title}</h3>
      <div class="nft-card-footer">
        <div class="nft-card-price">
          <span class="price-label">Price</span>
          <span class="price-value">${priceDisplay}</span>
        </div>
        <div class="nft-card-status status-${a.status}" role="img" aria-label="Status: ${statusLabel}">
          <span class="status-icon" aria-hidden="true">${statusIcon}</span>
          <span class="status-text">${statusLabel}</span>
        </div>
      </div>
    </div>
  </article>`;
}

/* ── Filters ─────────────────────────────────────────────── */
function bindFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.filter = btn.dataset.filter;

      document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      renderGallery();
    });
  });
}

/* ── Mobile Menu ─────────────────────────────────────────── */
function bindMobileMenu() {
  const btn = $('mobileMenuBtn');
  const nav = document.querySelector('.nav');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });

  nav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ── Wallet Connection ───────────────────────────────────── */
function bindWallet() {
  $('connectWalletBtn').addEventListener('click', () => connectWallet(false));
}

async function connectWallet(silent = false) {
  if (!window.ethereum) {
    if (!silent) toast('No Wallet Found', 'Install MetaMask to connect. Visit metamask.io', 'error');
    return;
  }

  try {
    const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
    if (!accounts.length) return;

    state.provider = new ethers.providers.Web3Provider(window.ethereum);
    state.signer   = state.provider.getSigner();
    state.address  = accounts[0];

    await ensurePolygon();
    updateWalletUI();

    if (!silent) toast('Wallet Connected', `${shortAddr(state.address)} on Polygon`, 'success');

    window.ethereum.on('accountsChanged', accs => {
      state.address = accs[0] || null;
      if (!state.address) disconnectWallet();
      else { updateWalletUI(); }
    });
    window.ethereum.on('chainChanged', () => window.location.reload());

  } catch (err) {
    if (!silent) toast('Connection Failed', err.message || 'Please try again', 'error');
  }
}

async function ensurePolygon() {
  const network = await state.provider.getNetwork();
  if (network.chainId !== CONFIG.CHAIN_ID) {
    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: '0x' + CONFIG.CHAIN_ID.toString(16) }],
      });
    } catch (switchErr) {
      if (switchErr.code === 4902) {
        await window.ethereum.request({
          method: 'wallet_addEthereumChain',
          params: [{
            chainId: '0x' + CONFIG.CHAIN_ID.toString(16),
            chainName: CONFIG.CHAIN_NAME,
            nativeCurrency: { name: 'MATIC', symbol: 'MATIC', decimals: 18 },
            rpcUrls: [CONFIG.CHAIN_RPC],
            blockExplorerUrls: [CONFIG.CHAIN_EXPLORER],
          }],
        });
      }
    }
  }
}

function updateWalletUI() {
  const btn = $('connectWalletBtn');
  const statusEl = $('walletStatus');
  const statusText = $('walletStatusText');

  if (state.address) {
    btn.innerHTML = `<span class="btn-icon" aria-hidden="true">◉</span><span class="btn-text">${shortAddr(state.address)}</span>`;
    btn.classList.add('connected');
    btn.setAttribute('aria-label', `Wallet connected: ${state.address}`);

    statusEl.removeAttribute('hidden');
    statusText.textContent = `Connected: ${state.address} — Polygon Mainnet`;
  } else {
    disconnectWallet();
  }
}

function disconnectWallet() {
  state.provider = null;
  state.signer   = null;
  state.address  = null;
  const btn = $('connectWalletBtn');
  btn.innerHTML = `<span class="btn-icon" aria-hidden="true">◉</span><span class="btn-text">Connect Wallet</span>`;
  btn.classList.remove('connected');
  btn.setAttribute('aria-label', 'Connect your crypto wallet');
  $('walletStatus').setAttribute('hidden', '');
}

/* ── Upload Zone ─────────────────────────────────────────── */
function bindUploadZone() {
  const zone    = $('uploadZone');
  const input   = $('artworkFile');
  const preview = $('uploadPreview');
  const inner   = $('uploadZoneInner');
  const previewImg = $('previewImage');
  const removeBtn  = $('removePreview');

  /* Keyboard activation */
  zone.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); input.click(); }
  });

  /* Drag-and-drop */
  zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('drag-over'); });
  zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
  zone.addEventListener('drop', e => {
    e.preventDefault();
    zone.classList.remove('drag-over');
    const file = e.dataTransfer?.files?.[0];
    if (file) handleFileSelect(file);
  });

  input.addEventListener('change', () => {
    if (input.files[0]) handleFileSelect(input.files[0]);
  });

  removeBtn.addEventListener('click', e => {
    e.stopPropagation();
    clearUpload();
  });

  function handleFileSelect(file) {
    if (!file.type.startsWith('image/') && file.type !== 'video/mp4') {
      toast('Unsupported File', 'Please upload a JPG, PNG, GIF, or MP4 file', 'error');
      return;
    }
    if (file.size > 100 * 1024 * 1024) {
      toast('File Too Large', 'Maximum file size is 100MB', 'error');
      return;
    }

    state.mintFile = file;

    const url = URL.createObjectURL(file);
    state.mintPreviewUrl = url;
    previewImg.src = url;
    previewImg.alt = `Preview of ${file.name}`;

    inner.setAttribute('hidden', '');
    preview.removeAttribute('hidden');

    updateCardPreview();
  }

  function clearUpload() {
    state.mintFile = null;
    if (state.mintPreviewUrl) { URL.revokeObjectURL(state.mintPreviewUrl); state.mintPreviewUrl = null; }
    input.value = '';
    previewImg.src = '';
    inner.removeAttribute('hidden');
    preview.setAttribute('hidden', '');
    updateCardPreview();
  }

  /* Entry point for other tools (e.g. the Draw Live canvas) to hand a File
     straight to the mint form as if it were dropped into the upload zone. */
  window.loadArtworkIntoMintForm = handleFileSelect;
}

/* ── Live Preview Panel ──────────────────────────────────── */
function bindPreviewLiveUpdate() {
  $('nftTitle').addEventListener('input', updateCardPreview);
  $('nftPrice').addEventListener('input', updateCardPreview);
  $('nftDescription').addEventListener('input', () => {
    const len = $('nftDescription').value.length;
    $('descCharCount').textContent = len;
    updateCardPreview();
  });
}

function updateCardPreview() {
  const title = $('nftTitle').value.trim() || 'Untitled NFT';
  const price = $('nftPrice').value ? `${$('nftPrice').value} MATIC` : '— MATIC';

  $('previewTitle').textContent = title;
  $('previewPrice').textContent = price;

  const placeholder = $('previewPlaceholder');
  const previewCardImg = $('previewCardImage');

  if (state.mintPreviewUrl) {
    placeholder.setAttribute('hidden', '');
    previewCardImg.src = state.mintPreviewUrl;
    previewCardImg.alt = `Preview of ${title}`;
    previewCardImg.removeAttribute('hidden');
  } else {
    placeholder.removeAttribute('hidden');
    previewCardImg.setAttribute('hidden', '');
  }
}

/* ── Mint Form ───────────────────────────────────────────── */
function bindMintForm() {
  $('mintForm').addEventListener('submit', async e => {
    e.preventDefault();
    await handleMint();
  });
}

async function handleMint() {
  /* Guard checks */
  if (!state.address) {
    toast('Wallet Required', 'Connect your MetaMask wallet first', 'error');
    return;
  }
  if (!state.mintFile) {
    toast('No Artwork', 'Please upload your artwork first', 'error');
    return;
  }
  if (!$('nftTitle').value.trim()) {
    toast('Title Required', 'Please give your NFT a title', 'error');
    $('nftTitle').focus();
    return;
  }

  if (CONFIG.PINATA_JWT === 'YOUR_PINATA_JWT_TOKEN_HERE') {
    toast('Setup Required', 'Add your Pinata JWT to js/config.js first — see the Setup Guide below', 'error');
    return;
  }
  if (CONFIG.CONTRACT_ADDRESS === 'YOUR_CONTRACT_ADDRESS_HERE') {
    toast('Setup Required', 'Add your contract address to js/config.js first — see the Setup Guide below', 'error');
    return;
  }

  const mintBtn    = $('mintBtn');
  const statusEl   = $('mintStatus');
  const statusText = $('mintStatusText');
  const spinner    = $('mintSpinner');

  const setStatus = (msg, showSpinner = true) => {
    statusEl.removeAttribute('hidden');
    statusText.textContent = msg;
    spinner.style.display  = showSpinner ? 'block' : 'none';
    statusEl.setAttribute('aria-live', 'assertive');
  };

  mintBtn.disabled = true;
  mintBtn.querySelector('.btn-text').textContent = 'Minting…';

  try {
    /* Step 1 — Upload image to IPFS */
    setStatus('Uploading image to IPFS…');
    const imageUri = await uploadFileToIPFS(state.mintFile, $('nftTitle').value.trim());

    /* Step 2 — Build & upload metadata JSON */
    setStatus('Uploading metadata to IPFS…');
    const metadata = {
      name:        $('nftTitle').value.trim(),
      description: $('nftDescription').value.trim() || '',
      image:       imageUri,
      attributes:  [
        { trait_type: 'Collection', value: "DAGGER'S WORLD" },
        { trait_type: 'Artist',     value: CONFIG.ARTIST_NAME },
      ],
      royalty_bps: Math.round(Number($('nftRoyalty').value || 10) * 100),
    };
    const metadataUri = await uploadJSONToIPFS(metadata, $('nftTitle').value.trim());

    /* Step 3 — Mint on-chain */
    setStatus('Confirm in MetaMask…');
    const txHash = await mintOnChain(metadataUri);

    /* Step 4 — Done */
    setStatus('NFT minted successfully! ✓', false);
    spinner.style.display = 'none';

    toast('NFT Minted!', `Transaction confirmed. View on PolygonScan.`, 'success');

    const explorerLink = `${CONFIG.CHAIN_EXPLORER}/tx/${txHash}`;
    setTimeout(() => {
      if (confirm(`NFT minted!\n\nView your transaction:\n${explorerLink}\n\nOpen PolygonScan?`)) {
        window.open(explorerLink, '_blank', 'noopener,noreferrer');
      }
    }, 500);

    $('mintForm').reset();
    state.mintFile = null;
    state.mintPreviewUrl = null;
    updateCardPreview();
    $('uploadZoneInner').removeAttribute('hidden');
    $('uploadPreview').setAttribute('hidden', '');

  } catch (err) {
    console.error('Mint error:', err);
    setStatus(`Error: ${err.message || 'Something went wrong'}`, false);
    toast('Mint Failed', err.reason || err.message || 'Please try again', 'error');
  } finally {
    mintBtn.disabled = false;
    mintBtn.querySelector('.btn-text').textContent = 'Mint NFT';
  }
}

/* ── IPFS Upload (Pinata) ────────────────────────────────── */
async function uploadFileToIPFS(file, name) {
  const form = new FormData();
  form.append('file', file, file.name);
  form.append('pinataMetadata', JSON.stringify({ name: `${name} — Image` }));
  form.append('pinataOptions', JSON.stringify({ cidVersion: 1 }));

  const res = await fetch('https://api.pinata.cloud/pinning/pinFileToIPFS', {
    method: 'POST',
    headers: { Authorization: `Bearer ${CONFIG.PINATA_JWT}` },
    body: form,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error?.reason || `IPFS upload failed (${res.status})`);
  }

  const data = await res.json();
  return `ipfs://${data.IpfsHash}`;
}

async function uploadJSONToIPFS(obj, name) {
  const res = await fetch('https://api.pinata.cloud/pinning/pinJSONToIPFS', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${CONFIG.PINATA_JWT}`,
    },
    body: JSON.stringify({
      pinataContent: obj,
      pinataMetadata: { name: `${name} — Metadata` },
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error?.reason || `Metadata upload failed (${res.status})`);
  }

  const data = await res.json();
  return `ipfs://${data.IpfsHash}`;
}

/* ── On-Chain Mint ───────────────────────────────────────── */
async function mintOnChain(metadataUri) {
  const contract = new ethers.Contract(CONFIG.CONTRACT_ADDRESS, NFT_ABI, state.signer);

  let tx;
  /* Try safeMint first (OpenZeppelin), fall back to mintTo (Thirdweb) */
  try {
    tx = await contract.safeMint(state.address, metadataUri);
  } catch {
    tx = await contract.mintTo(state.address, metadataUri);
  }

  await tx.wait();
  return tx.hash;
}

/* ── Modal ───────────────────────────────────────────────── */
function bindModal() {
  const overlay = $('modalOverlay');
  const closeBtn = $('modalClose');

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
}

function openModal(id) {
  const a = state.artworks.find(x => x.id === id);
  if (!a) return;

  const overlay = $('modalOverlay');
  const body    = $('modalBody');

  const statusIcon  = { available: '◆', minted: '✓', listed: '◈' }[a.status];
  const statusLabel = { available: 'Available', minted: 'Minted', listed: 'Listed' }[a.status];
  const priceDisplay = a.price ? `${a.price} MATIC` : 'Not listed';
  const openSeaLink  = `${CONFIG.OPENSEA_BASE}/${CONFIG.CONTRACT_ADDRESS}/${a.id}`;

  body.innerHTML = `
    <div class="modal-image-wrap">
      <img src="${a.file}" alt="${a.title} — original artwork by ${CONFIG.ARTIST_NAME}" />
    </div>
    <div class="modal-info">
      <p class="modal-collection">DAGGER'S WORLD</p>
      <h2 class="modal-title" id="modalTitle">${a.title}</h2>
      <p class="modal-edition">Edition ${a.edition} · 1 of 1</p>
      <p class="modal-desc">${a.description}</p>
      <div class="modal-tags">
        ${a.tags.map(t => `<span class="modal-tag">${t}</span>`).join('')}
      </div>
      <div class="modal-price-row">
        <div>
          <p class="modal-price-label">Current Price</p>
          <p class="modal-price-value">${priceDisplay}</p>
        </div>
        <div class="nft-card-status status-${a.status}" role="img" aria-label="Status: ${statusLabel}" style="align-self:flex-start">
          <span class="status-icon" aria-hidden="true">${statusIcon}</span>
          <span class="status-text">${statusLabel}</span>
        </div>
      </div>
      <div class="modal-actions">
        ${a.status === 'available' && !state.address ? `
          <button class="btn btn-primary btn-full" onclick="connectWallet(false)" aria-label="Connect wallet to mint this NFT">
            <span aria-hidden="true">◉</span> Connect Wallet to Mint
          </button>` : ''}
        ${a.status === 'minted' || a.status === 'listed' ? `
          <a href="${openSeaLink}" target="_blank" rel="noopener noreferrer"
            class="btn btn-primary btn-full"
            aria-label="View ${a.title} on OpenSea (opens in new tab)">
            <span aria-hidden="true">◈</span> View on OpenSea
          </a>` : ''}
        <a href="${a.file}" download="${a.title}"
          class="btn btn-secondary btn-full"
          aria-label="Download ${a.title} image">
          ↓ Download Image
        </a>
      </div>
    </div>`;

  overlay.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';

  /* Focus management */
  const closeBtn = $('modalClose');
  closeBtn.focus();

  /* Trap focus in modal */
  overlay.addEventListener('keydown', trapFocus);
}

function closeModal() {
  const overlay = $('modalOverlay');
  overlay.setAttribute('hidden', '');
  document.body.style.overflow = '';
  overlay.removeEventListener('keydown', trapFocus);
}

function trapFocus(e) {
  if (e.key !== 'Tab') return;
  const focusable = $('modalOverlay').querySelectorAll(
    'button, a, input, textarea, select, [tabindex]:not([tabindex="-1"])'
  );
  const first = focusable[0];
  const last  = focusable[focusable.length - 1];

  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault(); last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault(); first.focus();
  }
}

/* ── Toast Notifications ─────────────────────────────────── */
function toast(title, msg, type = 'info') {
  const icons = { success: '◈', error: '⚠', info: '◉' };
  const container = $('toastContainer');

  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  el.setAttribute('role', 'alert');
  el.setAttribute('aria-atomic', 'true');
  el.innerHTML = `
    <span class="toast-icon" aria-hidden="true">${icons[type]}</span>
    <div class="toast-body">
      <p class="toast-title">${title}</p>
      <p class="toast-msg">${msg}</p>
    </div>`;

  container.appendChild(el);

  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateX(2rem)';
    el.style.transition = 'opacity 0.3s, transform 0.3s';
    setTimeout(() => el.remove(), 300);
  }, 5000);
}

/* ── Helpers ─────────────────────────────────────────────── */
function shortAddr(addr) {
  return addr ? `${addr.slice(0, 6)}…${addr.slice(-4)}` : '';
}
