const { useEffect, useMemo, useState } = React;

const products = [
  { id: 'golden-hour', name: 'Golden Hour', tone: 'gold', description: 'Warm champagne tones and a softly luminous edge for the moments you want to keep close.' },
  { id: 'garden-reverie', name: 'Garden Reverie', tone: 'garden', description: 'Botanical greens and delicate pressed-flower details inspired by a garden in bloom.' },
  { id: 'pearl-tide', name: 'Pearl Tide', tone: 'pearl', description: 'A calm ivory and pearl finish with a gentle wave of translucent resin.' },
  { id: 'blush-keepsake', name: 'Blush Keepsake', tone: 'blush', description: 'Soft blush-pink accents for birthdays, engagements, and sweet everyday memories.' },
  { id: 'midnight-bloom', name: 'Midnight Bloom', tone: 'midnight', description: 'Deep charcoal resin with fine gold details for an elegant, dramatic display.' },
  { id: 'ivory-petals', name: 'Ivory Petals', tone: 'ivory', description: 'Creamy neutrals and floral-inspired texture for a timeless wedding keepsake.' },
  { id: 'amber-vow', name: 'Amber Vow', tone: 'amber', description: 'Honeyed amber layers that bring a sunset warmth to a favourite photograph.' },
  { id: 'sage-memories', name: 'Sage Memories', tone: 'sage', description: 'Quiet sage-green tones with a handmade, nature-led feel.' },
  { id: 'celestial-glow', name: 'Celestial Glow', tone: 'celestial', description: 'A pearly night-sky palette with tiny flecks of light and a polished finish.' },
  { id: 'heirloom', name: 'The Heirloom', tone: 'heirloom', description: 'A classic gilded border designed to turn an important day into a lasting heirloom.' },
];

const palettes = {
  gold: ['linear-gradient(135deg,#d9c08c,#765b36 28%,#ddc898 52%,#937447 77%,#ead8aa)', 'linear-gradient(155deg,#cba27e,#e5d6b6 49%,#889687)'],
  garden: ['linear-gradient(135deg,#8b9b73,#e0d7b2 24%,#667752 46%,#d5c98d 69%,#425b4b)', 'linear-gradient(145deg,#d4b98d,#9baa83 50%,#e6d3ab)'],
  pearl: ['linear-gradient(135deg,#f6f0dc,#c6c1b5 30%,#fff8e7 53%,#aab4ad 76%,#f4e9d2)', 'linear-gradient(155deg,#e8dfc9,#c2cfc8 51%,#f3e6d0)'],
  blush: ['linear-gradient(135deg,#e9b3a9,#9e6a68 28%,#f5d0c4 50%,#b27e76 74%,#eed1c1)', 'linear-gradient(145deg,#d39f91,#e9d2bc 50%,#a97470)'],
  midnight: ['linear-gradient(135deg,#2d2a26,#a88b55 27%,#242321 51%,#bea66f 73%,#171716)', 'linear-gradient(145deg,#313b3d,#938575 50%,#1e2627)'],
  ivory: ['linear-gradient(135deg,#f3ead7,#b69e7c 28%,#fff6e2 52%,#d0bd9a 76%,#eee2ce)', 'linear-gradient(150deg,#d9c8aa,#efe5ce 54%,#b8ad94)'],
  amber: ['linear-gradient(135deg,#c78443,#f0cb86 27%,#a56432 52%,#edc37a 73%,#925c35)', 'linear-gradient(145deg,#b87648,#e2c18b 50%,#6a7865)'],
  sage: ['linear-gradient(135deg,#9cab8d,#e1d7b7 28%,#748b76 52%,#c7c49c 75%,#576f5e)', 'linear-gradient(145deg,#829989,#e3d2ae 51%,#586f64)'],
  celestial: ['linear-gradient(135deg,#d5c8b5,#46505a 26%,#c6bfca 48%,#40495b 73%,#d9cba8)', 'linear-gradient(150deg,#40495b,#d9c7a8 50%,#827f96)'],
  heirloom: ['linear-gradient(135deg,#e5d3a6,#82623a 20%,#d7c293 37%,#775a38 61%,#e8d3a2 82%,#9d7c49)', 'linear-gradient(145deg,#d5b995,#f1e3c5 50%,#829083)'],
};

const concepts = [
  { title: 'A day to remember', occasion: 'Wedding concept', tone: 'gold' },
  { title: 'A little more sparkle', occasion: 'Birthday concept', tone: 'blush' },
  { title: 'Our favourite yes', occasion: 'Engagement concept', tone: 'pearl' },
  { title: 'Always, together', occasion: 'Anniversary concept', tone: 'sage' },
  { title: 'The family table', occasion: 'Family concept', tone: 'amber' },
  { title: 'A moment in bloom', occasion: 'Keepsake concept', tone: 'garden' },
];

function readStorage(key, fallback) {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
  catch { return fallback; }
}
function writeStorage(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; }
  catch { return false; }
}
function ArtFrame({ tone = 'gold', className = '' }) {
  const [frame, photo] = palettes[tone] || palettes.gold;
  return <div className={`art-frame ${className}`} style={{ '--art-frame': frame, '--art-photo': photo }}><div className="art-photo" aria-label="Resin frame design preview" /></div>;
}
function App() {
  const [favorites, setFavorites] = useState(() => readStorage('arat-favorites', []));
  const [photos, setPhotos] = useState(() => readStorage('arat-photos', []));
  const [orders, setOrders] = useState(() => readStorage('arat-demo-orders', []));
  const [filter, setFilter] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(products[0]);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [detailProduct, setDetailProduct] = useState(null);
  const [toast, setToast] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [ownerMode, setOwnerMode] = useState(false);
  const [payment, setPayment] = useState('cod');
  const [form, setForm] = useState({ name: '', phone: '', address: '', notes: '' });
  const [uploadName, setUploadName] = useState('');

  useEffect(() => { writeStorage('arat-favorites', favorites); }, [favorites]);
  useEffect(() => { writeStorage('arat-photos', photos); }, [photos]);
  useEffect(() => { writeStorage('arat-demo-orders', orders); }, [orders]);
  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(''), 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const visibleProducts = useMemo(() => filter === 'saved' ? products.filter(p => favorites.includes(p.id)) : products, [filter, favorites]);
  const savedDesigns = products.filter(p => favorites.includes(p.id));
  const notify = message => setToast(message);
  const goTo = id => {
    setMenuOpen(false);
    if (id === 'owner') { setOwnerMode(true); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    setOwnerMode(false);
    window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 10);
  };
  const toggleFavorite = product => {
    const next = favorites.includes(product.id) ? favorites.filter(id => id !== product.id) : [...favorites, product.id];
    setFavorites(next);
    notify(next.includes(product.id) ? `${product.name} saved to your favourites on this device.` : `${product.name} removed from your favourites.`);
  };
  const uploadPhoto = event => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { notify('Please choose an image file.'); return; }
    if (file.size > 8 * 1024 * 1024) { notify('Please choose a photo under 8 MB.'); return; }
    const reader = new FileReader();
    reader.onload = () => {
      const photo = { id: `${Date.now()}-${Math.random().toString(16).slice(2)}`, name: file.name, data: reader.result };
      const next = [photo, ...photos].slice(0, 4);
      if (!writeStorage('arat-photos', next)) { notify('This browser is out of local photo storage. Try a smaller photo.'); return; }
      setPhotos(next);
      setSelectedPhoto(photo);
      setUploadName(file.name);
      notify('Photo saved in this browser on this device.');
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };
  const updateForm = event => setForm({ ...form, [event.target.name]: event.target.value });
  const submitOrder = event => {
    event.preventDefault();
    if (!selectedPhoto) { notify('Upload or choose one of your saved photos first.'); return; }
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) { notify('Please add your name, phone number, and delivery address.'); return; }
    const order = {
      id: `AR-${String(Date.now()).slice(-6)}`,
      created: new Date().toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }),
      customer: form.name.trim(), phone: form.phone.trim(), address: form.address.trim(), notes: form.notes.trim(),
      product: selectedProduct.name, photoName: selectedPhoto.name, payment, status: 'New', price: 500,
    };
    const next = [order, ...orders];
    if (!writeStorage('arat-demo-orders', next)) { notify('Could not save the preview order in this browser.'); return; }
    setOrders(next);
    notify(`Order ${order.id} saved as a local preview. The owner has not received it yet.`);
  };
  const updateOrderStatus = (id, status) => setOrders(orders.map(order => order.id === id ? { ...order, status } : order));
  const shareSiteOnWhatsApp = () => {
    const url = 'https://dhurgaprasadhp2004-hue.github.io/arat-of-resin/';
    const message = `Discover ARAT_OF_RESIN — handmade resin frames for your favourite memories. Every design is ₹500. ${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };
  const copySiteLink = async () => {
    const url = 'https://dhurgaprasadhp2004-hue.github.io/arat-of-resin/';
    try {
      await navigator.clipboard.writeText(url);
      notify('Website link copied. You can paste it into WhatsApp or anywhere you like.');
    } catch {
      notify(`Copy was unavailable. Website link: ${url}`);
    }
  };

  return <>
    <div className="announcement">Hand-poured with care · Custom frames from ₹500</div>
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#top" onClick={() => setOwnerMode(false)} aria-label="ARAT of Resin home">
          <span className="brand-symbol">A</span><span className="brand-name">ARAT_OF_RESIN<small>MEMORIES MADE TIMELESS</small></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">☰</button>
        <nav className={`nav ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
          <button onClick={() => goTo('collections')}>PHOTO FRAMES</button>
          <button onClick={() => goTo('stories')}>HAPPY CUSTOMERS</button>
          <button onClick={() => goTo('custom')}>MAKE YOURS</button>
          <button className="nav-cta" onClick={() => goTo('custom')}>START A FRAME ↗</button>
        </nav>
      </div>
    </header>

    {ownerMode ? <OwnerDashboard orders={orders} updateOrderStatus={updateOrderStatus} onBack={() => { setOwnerMode(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }} /> : <>
      <main>
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="eyebrow">Handmade keepsakes · Made for your story</p>
            <h1>Memories<br />made <span>timeless.</span></h1>
            <p className="hero-text">Your favourite photographs deserve more than a place in your camera roll. Turn them into a one-of-a-kind resin keepsake, made with care for the moments that matter.</p>
            <button className="button" onClick={() => goTo('main-menu')}>Start your journey <span aria-hidden="true">↗</span></button>
          </div>
          <div className="hero-art-wrap" aria-label="Decorative resin photo frame artwork">
            <div className="hero-seal">MADE BY<br />HAND<br />✦</div>
            <div className="hero-frame"><div className="hero-frame-inner" /><div className="frame-caption">a moment, held forever</div></div>
            <div className="hero-art-label">A keepsake, just for you · 01 / 10</div>
          </div>
        </section>

        <section className="section menu-section" id="main-menu">
          <div className="section-heading"><div><p className="section-kicker">Explore the atelier</p><h2>Find your kind of keepsake.</h2></div><p>Every piece begins with a photograph and ends with a story you can hold. Choose where you would like to begin.</p></div>
          <div className="menu-grid">
            <button className="menu-card" onClick={() => goTo('collections')}><span className="menu-number">01</span><div><h3>Photo Frames</h3><p>Explore ten handmade looks, each ready to make your favourite moment shine.</p></div><span className="menu-arrow" aria-hidden="true">↗</span></button>
            <button className="menu-card" onClick={() => goTo('stories')}><span className="menu-number">02</span><div><h3>Happy Customers</h3><p>Browse occasion-inspired concepts and imagine a keepsake of your own.</p></div><span className="menu-arrow" aria-hidden="true">↗</span></button>
            <button className="menu-card" onClick={() => goTo('custom')}><span className="menu-number">03</span><div><h3>Make Yours</h3><p>Choose your photograph, select a design, and add the details that make it yours.</p></div><span className="menu-arrow" aria-hidden="true">↗</span></button>
          </div>
        </section>

        <section className="section collection-section" id="collections">
          <div className="section-heading"><div><p className="section-kicker">The keepsake collection</p><h2>Ten ways to hold a memory.</h2></div><div className="collection-tools"><button className={`filter-button ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All frames · 10</button><button className={`filter-button ${filter === 'saved' ? 'active' : ''}`} onClick={() => setFilter('saved')}>♡ Saved · {favorites.length}</button></div></div>
          {visibleProducts.length ? <div className="product-grid">{visibleProducts.map(product => <ProductCard key={product.id} product={product} liked={favorites.includes(product.id)} onLike={() => toggleFavorite(product)} onDetails={() => setDetailProduct(product)} onChoose={() => { setSelectedProduct(product); goTo('custom'); }} />)}</div> : <div className="empty-orders">Your saved frames will appear here when you tap the heart.</div>}
        </section>

        <section className="section stories-section" id="stories">
          <div className="section-heading"><div><p className="section-kicker">Made to be remembered</p><h2>Stories worth keeping.</h2></div><p>These are sample design concepts for weddings, birthdays, anniversaries, and all the in-between moments. Real customer creations and reviews can be added as orders are completed.</p></div>
          <span className="gallery-badge">Design inspiration · sample concepts</span>
          <div className="gallery-grid">{concepts.map((item, index) => <article className="gallery-card" key={item.title}><div className="gallery-art"><ArtFrame tone={item.tone} /></div><div className="gallery-copy"><strong>{item.title}</strong><span>{item.occasion} · concept {String(index + 1).padStart(2, '0')}</span></div></article>)}</div>
          <div className="review-empty"><strong>Your story could be next.</strong>Customer reviews will appear here after the first real orders are delivered.</div>
        </section>

        <section className="section custom-section" id="custom">
          <div className="custom-layout">
            <div className="custom-aside"><p className="section-kicker">A keepsake with your name on it</p><h2>Make a little piece of forever.</h2><p>Choose a photo you love, find a frame that feels like you, and share the details you want us to know.</p><div className="custom-note"><strong>Every frame is ₹500.</strong><br />Made by hand, one memory at a time. Your uploaded photos stay in this browser on this device in this preview.</div></div>
            <form className="custom-form" onSubmit={submitOrder}>
              <div className="form-step"><div className="form-step-head"><span className="step-num">1</span><h3>Choose your photograph</h3></div><label className="upload-box"><span><strong>{uploadName || 'Upload a favourite photo'}</strong><p>JPG or PNG · Up to 8 MB. Saved only in this browser for this preview.</p><input type="file" accept="image/*" onChange={uploadPhoto} aria-label="Upload a photograph" /></span></label>
                {photos.length > 0 && <><div className="saved-photo-list" aria-label="Saved photographs">{photos.map(photo => <button type="button" key={photo.id} className={`saved-photo ${selectedPhoto?.id === photo.id ? 'selected' : ''}`} onClick={() => { setSelectedPhoto(photo); setUploadName(photo.name); }} aria-label={`Select ${photo.name}`}><img src={photo.data} alt="Saved upload" /></button>)}</div><p className="prototype-note">{photos.length} photo{photos.length === 1 ? '' : 's'} saved in this browser · choose a thumbnail to use it</p></>}
              </div>
              <div className="form-step"><div className="form-step-head"><span className="step-num">2</span><h3>Pick a frame design</h3></div><div className="design-select">{products.map(product => <button type="button" key={product.id} className={`design-choice ${selectedProduct.id === product.id ? 'selected' : ''}`} onClick={() => setSelectedProduct(product)} aria-pressed={selectedProduct.id === product.id}><ArtFrame tone={product.tone} /><span>{product.name}</span></button>)}</div></div>
              <div className="form-step"><div className="form-step-head"><span className="step-num">3</span><h3>Add your details</h3></div><div className="field-grid">
                <div className="field"><label htmlFor="customer-name">Your name</label><input id="customer-name" name="name" autoComplete="name" value={form.name} onChange={updateForm} placeholder="Name" required /></div>
                <div className="field"><label htmlFor="customer-phone">Phone number</label><input id="customer-phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={updateForm} placeholder="+91" required /></div>
                <div className="field full"><label htmlFor="customer-address">Delivery address</label><textarea id="customer-address" name="address" autoComplete="street-address" value={form.address} onChange={updateForm} placeholder="House, street, city, state, PIN code" required /></div>
                <div className="field full"><label htmlFor="customer-notes">Customization notes</label><textarea id="customer-notes" name="notes" value={form.notes} onChange={updateForm} placeholder="Colours, occasion, names, date, or anything else to include" /></div>
              </div></div>
              <div className="form-step"><div className="form-step-head"><span className="step-num">4</span><h3>Preview and payment</h3></div>
                <div className="preview-order"><div className="preview-photo">{selectedPhoto ? <img src={selectedPhoto.data} alt="Selected photo preview" /> : <span className="preview-placeholder">Your photo<br />will appear here</span>}</div><div className="preview-meta"><strong>{selectedProduct.name}</strong><p>Custom resin frame · ₹500<br />{selectedPhoto ? `Photo: ${selectedPhoto.name}` : 'Choose a photograph above to complete your preview.'}</p></div></div>
                <div className="payment-options"><label className="payment-option"><input type="radio" name="payment" checked={payment === 'cod'} onChange={() => setPayment('cod')} /><span>Cash on delivery<small>Payment gateway setup is not connected yet.</small></span></label><label className="payment-option"><input type="radio" name="payment" checked={payment === 'online'} onChange={() => { setPayment('online'); notify('Online payment will be available after the payment gateway is connected.'); }} /><span>Online payment<small>Gateway connection required before checkout.</small></span></label></div>
              </div>
              <button className="button dark order-submit" type="submit">Save order preview <span aria-hidden="true">↗</span></button>
              <p className="prototype-note">Preview only: this saves on this device. It does not send the order or photo to the owner. Secure ordering and online payments need the business integrations.</p>
              <div className="saved-section"><h3>Your saved designs</h3>{savedDesigns.length ? <div className="saved-links">{savedDesigns.map(product => <button type="button" className="saved-link" key={product.id} onClick={() => setSelectedProduct(product)}><ArtFrame tone={product.tone} />{product.name}</button>)}</div> : <p className="prototype-note" style={{ textAlign: 'left' }}>Tap the heart on any frame to save it here in this browser.</p>}</div>
            </form>
          </div>
        </section>
      </main>
      <footer className="site-footer"><div className="footer-top"><div><a className="brand" href="#top"><span className="brand-symbol">A</span><span className="brand-name">ARAT_OF_RESIN<small>MEMORIES MADE TIMELESS</small></span></a><p className="footer-tagline">Every picture has a story. Every frame preserves a memory.</p></div><div className="footer-links"><button onClick={() => goTo('collections')}>Photo frames</button><button onClick={() => goTo('stories')}>Inspiration</button><button onClick={() => goTo('custom')}>Make yours</button><button onClick={shareSiteOnWhatsApp}>Share on WhatsApp ↗</button><button onClick={copySiteLink}>Copy site link</button><button onClick={() => goTo('owner')}>Owner preview</button></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} ARAT_OF_RESIN</span><span>Handmade with care · Made for your memories</span></div></footer>
    </>}

    {detailProduct && <ProductModal product={detailProduct} liked={favorites.includes(detailProduct.id)} onClose={() => setDetailProduct(null)} onLike={() => toggleFavorite(detailProduct)} onChoose={() => { setSelectedProduct(detailProduct); setDetailProduct(null); goTo('custom'); }} />}
    {toast && <div className="toast" role="status" aria-live="polite">{toast}</div>}
  </>;
}

function ProductCard({ product, liked, onLike, onDetails, onChoose }) {
  return <article className="product-card"><div className="product-visual"><ArtFrame tone={product.tone} /><button type="button" className={`favorite-button ${liked ? 'liked' : ''}`} onClick={onLike} aria-label={liked ? `Remove ${product.name} from saved frames` : `Save ${product.name}`} aria-pressed={liked}>{liked ? '♥' : '♡'}</button></div><div className="product-info"><div className="product-line"><div><h3>{product.name}</h3><p>Hand-poured resin keepsake</p></div><span className="price">₹500</span></div><div className="product-actions"><button type="button" onClick={onDetails}>Explore details</button><button type="button" onClick={onChoose}>Make yours ↗</button></div></div></article>;
}

function ProductModal({ product, liked, onClose, onLike, onChoose }) {
  useEffect(() => {
    const onKey = event => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return <div className="modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button type="button" className="modal-close" onClick={onClose} aria-label="Close details">×</button><div className="modal-art"><ArtFrame tone={product.tone} /></div><div className="modal-copy"><p className="section-kicker">A frame made for a memory</p><h3 id="modal-title">{product.name}</h3><p>{product.description}</p><div className="modal-price">Custom frame · ₹500</div><div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}><button className="button dark" onClick={onChoose}>Make yours ↗</button><button className="button outline" onClick={onLike}>{liked ? '♥ Saved' : '♡ Save frame'}</button></div></div></section></div>;
}

function OwnerDashboard({ orders, updateOrderStatus, onBack }) {
  return <section className="owner-section visible"><p className="section-kicker">Studio · Owner view preview</p><div className="section-heading"><div><h2>Order desk</h2><p>Manage preview orders saved in this browser.</p></div><button className="button dark" onClick={onBack}>Back to storefront</button></div><div className="owner-banner"><strong>Local preview only.</strong> This dashboard has no sign-in and can only see orders saved in this browser. Connect Supabase Auth and row-level security before using real customer details online.</div>{orders.length ? <div className="owner-orders">{orders.map(order => <article className="owner-order" key={order.id}><div><strong>{order.id} · {order.customer}</strong><small>{order.created} · {order.phone}</small></div><div><strong>{order.product}</strong><small>Photo: {order.photoName}</small></div><div><strong>₹{order.price} · {order.payment === 'cod' ? 'Cash on delivery' : 'Online payment'}</strong><small>{order.address}</small></div><label><span className="visually-hidden">Order status for {order.id}</span><select value={order.status} onChange={event => updateOrderStatus(order.id, event.target.value)}><option>New</option><option>Confirmed</option><option>Making</option><option>Ready</option><option>Delivered</option></select></label></article>)}</div> : <div className="empty-orders">No preview orders saved in this browser yet.</div>}</section>;
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
