const { useEffect, useMemo, useState } = React;
const backendSettings = window.ARAT_SUPABASE || {};
const supabaseClient = (() => {
  if (!window.supabase?.createClient || !backendSettings.url || !backendSettings.publishableKey) return null;
  try {
    return window.supabase.createClient(backendSettings.url, backendSettings.publishableKey, {
      auth: { autoRefreshToken: true, persistSession: true, detectSessionInUrl: true },
    });
  } catch { return null; }
})();
const backendReady = Boolean(supabaseClient && backendSettings.ordersEnabled === true);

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
function blobFromDataUrl(dataUrl) {
  const [metadata, encoded] = dataUrl.split(',');
  const mimeType = metadata.match(/^data:(.*?);base64/i)?.[1] || 'image/jpeg';
  const binary = atob(encoded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return new Blob([bytes], { type: mimeType });
}
function ArtFrame({ tone = 'gold', className = '' }) {
  const [frame, photo] = palettes[tone] || palettes.gold;
  return <div className={`art-frame ${className}`} style={{ '--art-frame': frame, '--art-photo': photo }}><div className="art-photo" aria-label="Resin frame design preview" /></div>;
}
function App() {
  const [favorites, setFavorites] = useState(() => readStorage('arat-favorites', []));
  const [photos, setPhotos] = useState(() => readStorage('arat-photos', []));
  const [filter, setFilter] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(products[0]);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [detailProduct, setDetailProduct] = useState(null);
  const [toast, setToast] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [ownerMode, setOwnerMode] = useState(() => new URLSearchParams(window.location.search).get('owner') === '1');
  const [view, setView] = useState(() => new URLSearchParams(window.location.search).get('owner') === '1' ? 'menu' : 'welcome');
  const [orderConsent, setOrderConsent] = useState(false);
  const [orderBusy, setOrderBusy] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', address: '', notes: '' });
  const [uploadName, setUploadName] = useState('');

  useEffect(() => { writeStorage('arat-favorites', favorites); }, [favorites]);
  useEffect(() => { writeStorage('arat-photos', photos); }, [photos]);
  useEffect(() => {
    const initialOwner = new URLSearchParams(window.location.search).get('owner') === '1';
    window.history.replaceState({ aratView: true, view: initialOwner ? 'menu' : 'welcome', owner: initialOwner }, '', window.location.href);
    const handlePopState = event => {
      const urlOwner = new URLSearchParams(window.location.search).get('owner') === '1';
      const state = event.state;
      setOwnerMode(urlOwner || Boolean(state?.owner));
      setView(state?.aratView && state.view ? state.view : urlOwner ? 'menu' : 'welcome');
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);
  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(''), 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const visibleProducts = useMemo(() => filter === 'saved' ? products.filter(p => favorites.includes(p.id)) : products, [filter, favorites]);
  const savedDesigns = products.filter(p => favorites.includes(p.id));
  const notify = message => setToast(message);
  const goBack = fallback => {
    if (window.history.state?.aratView) window.history.back();
    else goTo(fallback);
  };
  const goTo = id => {
    setMenuOpen(false);
    if (id === 'owner') {
      const url = new URL(window.location.href);
      url.searchParams.set('owner', '1');
      window.history.pushState({ aratView: true, view: 'menu', owner: true }, '', `${url.pathname}${url.search}${url.hash}`);
      setOwnerMode(true);
      setView('menu');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setOwnerMode(false);
    const url = new URL(window.location.href);
    url.searchParams.delete('owner');
    const nextView = id === 'top' ? 'welcome' : id === 'main-menu' ? 'menu' : id;
    window.history.pushState({ aratView: true, view: nextView, owner: false }, '', `${url.pathname}${url.search}${url.hash}`);
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const toggleFavorite = product => {
    const next = favorites.includes(product.id) ? favorites.filter(id => id !== product.id) : [...favorites, product.id];
    setFavorites(next);
    notify(next.includes(product.id) ? `${product.name} saved to your favourites on this device.` : `${product.name} removed from your favourites.`);
  };
  const uploadPhoto = event => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) { notify('Please choose a JPG, PNG, or WebP image.'); return; }
    if (file.size > 8 * 1024 * 1024) { notify('Please choose a photo under 8 MB.'); return; }
    const reader = new FileReader();
    reader.onload = () => {
      const photo = { id: `${Date.now()}-${Math.random().toString(16).slice(2)}`, name: file.name, data: reader.result, type: file.type };
      const next = [photo, ...photos].slice(0, 4);
      setSelectedPhoto(photo);
      setUploadName(file.name);
      if (writeStorage('arat-photos', next)) {
        setPhotos(next);
        notify('Photo selected and saved in this browser for future visits.');
      } else {
        notify('Photo selected for this order. Browser storage is full, so it will not be saved for future visits.');
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };
  const updateForm = event => setForm({ ...form, [event.target.name]: event.target.value });
  const submitOrder = async event => {
    event.preventDefault();
    if (!selectedPhoto) { notify('Upload or choose one of your saved photos first.'); return; }
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) { notify('Please add your name, phone number, and delivery address.'); return; }
    if (!orderConsent) { notify('Please agree to send your details and photo to the owner for this order.'); return; }
    if (!backendReady) { notify('Secure online ordering is not connected yet. The owner needs to finish Supabase setup.'); return; }
    setOrderBusy(true);
    try {
      const orderId = crypto.randomUUID();
      const extension = (selectedPhoto.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 8) || 'jpg';
      const photoPath = `orders/${orderId}/${crypto.randomUUID()}.${extension}`;
      const photoBlob = blobFromDataUrl(selectedPhoto.data);
      const { error: uploadError } = await supabaseClient.storage.from('order-photos').upload(photoPath, photoBlob, {
        cacheControl: '3600', contentType: photoBlob.type, upsert: false,
      });
      if (uploadError) throw uploadError;
      const { error: orderError } = await supabaseClient.from('orders').insert({
        id: orderId,
        customer_name: form.name.trim(),
        customer_phone: form.phone.trim(),
        delivery_address: form.address.trim(),
        frame_id: selectedProduct.id,
        frame_name: selectedProduct.name,
        price_inr: 500,
        customization_notes: form.notes.trim(),
        payment_method: 'cod',
        photo_path: photoPath,
        status: 'new',
      });
      if (orderError) throw orderError;
      setForm({ name: '', phone: '', address: '', notes: '' });
      setOrderConsent(false);
      setSelectedPhoto(null);
      setUploadName('');
      notify('Your request was sent to ARAT_OF_RESIN. The owner can see it in the secure order dashboard.');
    } catch (error) {
      notify(`Order could not be sent: ${error?.message || 'Please try again later.'}`);
    } finally {
      setOrderBusy(false);
    }
  };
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
        <a className="brand" href="#top" onClick={event => { event.preventDefault(); goTo('top'); }} aria-label="ARAT of Resin home">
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

    {ownerMode ? <OwnerDashboard supabase={supabaseClient} configured={backendReady} onBack={() => {
      const url = new URL(window.location.href);
      url.searchParams.delete('owner');
      window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
      setOwnerMode(false);
      setView('menu');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }} /> : <>
      <main>
        {view === 'welcome' && <section className="hero" id="top">
          <div className="hero-copy">
            <p className="eyebrow">Handmade keepsakes · Made for your story</p>
            <h1>Memories<br />made <span>timeless.</span></h1>
            <p className="hero-text">Your favourite photographs deserve more than a place in your camera roll. Turn them into a one-of-a-kind resin keepsake, made with care for the moments that matter.</p>
            <div className="hero-actions">
              <button className="button" onClick={() => goTo('main-menu')}>Start your journey <span aria-hidden="true">↗</span></button>
              <a className="button outline" href="https://github.com/dhurgaprasadhp2004-hue/arat-of-resin/releases/download/v1.0.0/ARAT_OF_RESIN-Customer-v1.0.0.apk" download>Download Android app <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className="hero-art-wrap" aria-label="Decorative resin photo frame artwork">
            <div className="hero-seal">MADE BY<br />HAND<br />✦</div>
            <div className="hero-frame"><div className="hero-frame-inner" /><div className="frame-caption">a moment, held forever</div></div>
            <div className="hero-art-label">A keepsake, just for you · 01 / 10</div>
          </div>
        </section>}

        {view === 'menu' && <section className="section menu-section" id="main-menu">
          <button className="view-back" onClick={() => goBack('top')} aria-label="Go back to the previous page"><span className="back-icon" aria-hidden="true">‹</span><span>Back</span></button>
          <div className="section-heading"><div><p className="section-kicker">Explore the atelier</p><h2>Find your kind of keepsake.</h2></div><p>Every piece begins with a photograph and ends with a story you can hold. Choose where you would like to begin.</p></div>
          <div className="menu-grid">
            <button className="menu-card" onClick={() => goTo('collections')}><span className="menu-number">01</span><div><h3>Photo Frames</h3><p>Explore ten handmade looks, each ready to make your favourite moment shine.</p></div><span className="menu-arrow" aria-hidden="true">↗</span></button>
            <button className="menu-card" onClick={() => goTo('stories')}><span className="menu-number">02</span><div><h3>Happy Customers</h3><p>Browse occasion-inspired concepts and imagine a keepsake of your own.</p></div><span className="menu-arrow" aria-hidden="true">↗</span></button>
            <button className="menu-card" onClick={() => goTo('custom')}><span className="menu-number">03</span><div><h3>Make Yours</h3><p>Choose your photograph, select a design, and add the details that make it yours.</p></div><span className="menu-arrow" aria-hidden="true">↗</span></button>
          </div>
        </section>}

        {view === 'collections' && <section className="section collection-section" id="collections">
          <button className="view-back" onClick={() => goBack('main-menu')} aria-label="Go back to the previous page"><span className="back-icon" aria-hidden="true">‹</span><span>Back to choices</span></button>
          <div className="section-heading"><div><p className="section-kicker">The keepsake collection</p><h2>Ten ways to hold a memory.</h2></div><div className="collection-tools"><button className={`filter-button ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All frames · 10</button><button className={`filter-button ${filter === 'saved' ? 'active' : ''}`} onClick={() => setFilter('saved')}>♡ Saved · {favorites.length}</button></div></div>
          {visibleProducts.length ? <div className="product-grid">{visibleProducts.map(product => <ProductCard key={product.id} product={product} liked={favorites.includes(product.id)} onLike={() => toggleFavorite(product)} onDetails={() => setDetailProduct(product)} onChoose={() => { setSelectedProduct(product); goTo('custom'); }} />)}</div> : <div className="empty-orders">Your saved frames will appear here when you tap the heart.</div>}
        </section>}

        {view === 'stories' && <section className="section stories-section" id="stories">
          <button className="view-back" onClick={() => goBack('main-menu')} aria-label="Go back to the previous page"><span className="back-icon" aria-hidden="true">‹</span><span>Back to choices</span></button>
          <div className="section-heading"><div><p className="section-kicker">Made to be remembered</p><h2>Stories worth keeping.</h2></div><p>These are sample design concepts for weddings, birthdays, anniversaries, and all the in-between moments. Real customer creations and reviews can be added as orders are completed.</p></div>
          <span className="gallery-badge">Design inspiration · sample concepts</span>
          <div className="gallery-grid">{concepts.map((item, index) => <article className="gallery-card" key={item.title}><div className="gallery-art"><ArtFrame tone={item.tone} /></div><div className="gallery-copy"><strong>{item.title}</strong><span>{item.occasion} · concept {String(index + 1).padStart(2, '0')}</span></div></article>)}</div>
          <div className="review-empty"><strong>Your story could be next.</strong>Customer reviews will appear here after the first real orders are delivered.</div>
        </section>}

        {view === 'custom' && <section className="section custom-section" id="custom">
          <button className="view-back" onClick={() => goBack('main-menu')} aria-label="Go back to the previous page"><span className="back-icon" aria-hidden="true">‹</span><span>Back to choices</span></button>
          <div className="custom-layout">
            <div className="custom-aside"><p className="section-kicker">A keepsake with your name on it</p><h2>Make a little piece of forever.</h2><p>Choose a photo you love, find a frame that feels like you, and share the details you want us to know.</p><div className="custom-note"><strong>Every frame is ₹500.</strong><br />Made by hand, one memory at a time. Your photo is uploaded to private order storage when you submit.</div></div>
            <form className="custom-form" onSubmit={submitOrder}>
              <div className="form-step"><div className="form-step-head"><span className="step-num">1</span><h3>Choose your photograph</h3></div><label className="upload-box"><span><strong>{uploadName || 'Upload a favourite photo'}</strong><p>JPG, PNG, or WebP · Up to 8 MB. Uploaded privately when you submit your order.</p><input type="file" accept="image/jpeg,image/png,image/webp" onChange={uploadPhoto} aria-label="Upload a photograph" /></span></label>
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
                <div className="payment-options"><label className="payment-option"><input type="radio" name="payment" checked readOnly /><span>Cash on delivery<small>Confirm delivery and payment details with the owner after submitting.</small></span></label><div className="payment-option"><span aria-hidden="true">⌛</span><span>Online payment<small>Available after the payment gateway is connected.</small></span></div></div>
              </div>
              <label className="payment-option order-consent"><input type="checkbox" checked={orderConsent} onChange={event => setOrderConsent(event.target.checked)} required /><span>I agree to send my name, phone, delivery address, customization notes, and selected photo to ARAT_OF_RESIN to process this order.</span></label>
              <button className="button dark order-submit" type="submit" disabled={!backendReady || orderBusy}>{orderBusy ? 'Sending request…' : backendReady ? 'Place order request' : 'Order system setup pending'} <span aria-hidden="true">↗</span></button>
              <p className="prototype-note">{backendReady ? 'Your order and photo go to private storage and appear in the owner dashboard.' : 'The secure order system needs a Supabase project and owner account before this form can accept requests.'} Online payment is not active yet.</p>
              <div className="saved-section"><h3>Your saved designs</h3>{savedDesigns.length ? <div className="saved-links">{savedDesigns.map(product => <button type="button" className="saved-link" key={product.id} onClick={() => setSelectedProduct(product)}><ArtFrame tone={product.tone} />{product.name}</button>)}</div> : <p className="prototype-note" style={{ textAlign: 'left' }}>Tap the heart on any frame to save it here in this browser.</p>}</div>
            </form>
          </div>
        </section>}
      </main>
      <footer className="site-footer"><div className="footer-top"><div><a className="brand" href="#top" onClick={event => { event.preventDefault(); goTo('top'); }}><span className="brand-symbol">A</span><span className="brand-name">ARAT_OF_RESIN<small>MEMORIES MADE TIMELESS</small></span></a><p className="footer-tagline">Every picture has a story. Every frame preserves a memory.</p></div><div className="footer-links"><button onClick={() => goTo('collections')}>Photo frames</button><button onClick={() => goTo('stories')}>Inspiration</button><button onClick={() => goTo('custom')}>Make yours</button><a href="https://github.com/dhurgaprasadhp2004-hue/arat-of-resin/releases/download/v1.0.0/ARAT_OF_RESIN-Customer-v1.0.0.apk" download>Download Android app</a><button onClick={shareSiteOnWhatsApp}>Share on WhatsApp ↗</button><button onClick={copySiteLink}>Copy site link</button><button onClick={() => goTo('owner')}>Owner dashboard</button></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} ARAT_OF_RESIN</span><span>Handmade with care · Made for your memories</span></div></footer>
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

function OwnerDashboard({ supabase, configured, onBack }) {
  const [email, setEmail] = useState('');
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const isOwner = Boolean(user?.id);

  useEffect(() => {
    if (!supabase) return undefined;
    let active = true;
    supabase.auth.getSession().then(({ data }) => { if (active) setUser(data.session?.user || null); });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => setUser(session?.user || null));
    return () => { active = false; subscription.unsubscribe(); };
  }, [supabase]);

  useEffect(() => {
    if (!supabase || !isOwner) { setOrders([]); return undefined; }
    let active = true;
    const loadOrders = async () => {
      setLoading(true);
      const { data, error } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
      if (!active) return;
      if (error) {
        setMessage(`Could not load orders: ${error.message}`);
        setLoading(false);
        return;
      }
      const withPhotos = await Promise.all((data || []).map(async order => {
        const { data: signedPhoto } = await supabase.storage.from('order-photos').createSignedUrl(order.photo_path, 300);
        return { ...order, photoUrl: signedPhoto?.signedUrl || '' };
      }));
      if (active) { setOrders(withPhotos); setMessage(''); setLoading(false); }
    };
    loadOrders();
    const channel = supabase.channel('arat-owner-orders').on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, loadOrders).subscribe();
    return () => { active = false; supabase.removeChannel(channel); };
  }, [supabase, isOwner]);

  const signIn = async event => {
    event.preventDefault();
    if (!supabase) { setMessage('Complete the Supabase project setup first.'); return; }
    if (!email.trim()) { setMessage('Enter the owner email address.'); return; }
    setBusy(true);
    const ownerApp = new URLSearchParams(window.location.search).get('ownerApp') === '1';
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: { shouldCreateUser: false, emailRedirectTo: ownerApp ? 'aratofresin://owner-auth' : `${window.location.origin}${window.location.pathname}?owner=1` },
    });
    setMessage(error ? `Sign-in link could not be sent: ${error.message}` : 'Check the owner email inbox for a secure sign-in link.');
    setBusy(false);
  };
  const updateStatus = async (orderId, status) => {
    const { error } = await supabase.from('orders').update({ status }).eq('id', orderId);
    if (error) setMessage(`Status was not updated: ${error.message}`);
    else setOrders(current => current.map(order => order.id === orderId ? { ...order, status } : order));
  };

  return <section className="owner-section visible">
    <p className="section-kicker">Private · Owner dashboard</p>
    <div className="section-heading"><div><h2>Order desk</h2><p>Customer requests submitted on the website appear here.</p></div><button className="button dark" onClick={onBack}>Back to storefront</button></div>
    {!configured ? <div className="owner-banner"><strong>Supabase setup required.</strong> Add the project URL, publishable key, and owner User UID to <code>supabase-config.js</code>, then run <code>supabase/schema.sql</code> in the Supabase SQL Editor.</div> : !user ? <form className="custom-form owner-login" onSubmit={signIn}><div className="owner-banner">Sign in with the owner email to view customer requests. Database policies restrict access to the configured owner User UID.</div><div className="field"><label htmlFor="owner-email">Owner email</label><input id="owner-email" type="email" autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} required /></div><button className="button dark" type="submit" disabled={busy}>{busy ? 'Sending sign-in link…' : 'Email me a secure sign-in link'}</button>{message && <p className="prototype-note" role="status">{message}</p>}</form> : !isOwner ? <div className="owner-banner">Signed in as {user.email}, which is not the configured owner account. <button className="text-button" onClick={() => supabase.auth.signOut()}>Sign out</button></div> : <>
      <div className="owner-banner"><strong>Signed in as {user.email}.</strong> New orders update here automatically. Customer photos are private and shown through temporary access links.</div>
      {message && <p className="prototype-note" role="status">{message}</p>}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}><button className="text-button" onClick={() => window.location.reload()}>Refresh orders</button><button className="text-button" onClick={() => supabase.auth.signOut()}>Sign out</button></div>
      {loading ? <div className="empty-orders">Loading orders…</div> : orders.length ? <div className="owner-orders">{orders.map(order => <article className="owner-order" key={order.id}><div><strong>{order.customer_name}</strong><small>{new Date(order.created_at).toLocaleString()} · {order.customer_phone}</small><small>{order.delivery_address}</small></div><div><strong>{order.frame_name} · ₹{order.price_inr}</strong><small>{order.customization_notes || 'No customization notes'}</small>{order.photoUrl && <a href={order.photoUrl} target="_blank" rel="noreferrer">View customer photo ↗</a>}</div><label><span className="visually-hidden">Order status</span><select value={order.status} onChange={event => updateStatus(order.id, event.target.value)}><option value="new">New</option><option value="confirmed">Confirmed</option><option value="making">Making</option><option value="ready">Ready</option><option value="delivered">Delivered</option><option value="cancelled">Cancelled</option></select></label></article>)}</div> : <div className="empty-orders">No customer requests yet. New website orders will appear here.</div>}
    </>}
    {!message && configured && !user && <p className="prototype-note">Only the configured owner account can open customer orders.</p>}
  </section>;
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
