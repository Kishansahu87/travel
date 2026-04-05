// js/render.js — Renders all dynamic sections

// SERVICES
document.getElementById("services-grid").innerHTML = SERVICES.map(
  (s) => `
    <div class="service-card">
      <div class="icon">${s.icon}</div>
      <h4>${s.title}</h4>
    </div>`,
).join("");

// DESTINATIONS
document.getElementById("destinations-grid").innerHTML = DESTINATIONS.map(
  (d) => `
    <div class="dest-card">
      <img src="${d.img}" alt="${d.name}" loading="lazy" />
      <div class="dest-overlay">
        <h3>${d.name}</h3>
        <p>${d.tagline}</p>
      </div>
      <div class="dest-price">${d.price}</div>
    </div>`,
).join("");

// HOTELS
document.getElementById("hotels-grid").innerHTML = HOTELS.map(
  (h) => `
    <div class="hotel-card">
      <div class="hotel-img"><img src="${h.img}" alt="${h.name}" loading="lazy" /></div>
      <div class="hotel-body">
        <h3>${h.name}</h3>
        <p class="hotel-location"><i class="fas fa-map-marker-alt"></i> ${h.location}</p>
        <div class="hotel-meta">
          <div class="hotel-stars">${h.stars}</div>
          <div class="hotel-price">${h.price}</div>
        </div>
      </div>
    </div>`,
).join("");

// ADVENTURES
document.getElementById("adventure-grid").innerHTML = ADVENTURES.map(
  (a) => `
    <div class="adv-card">
      <img src="${a.img}" alt="${a.name}" loading="lazy" />
      <div class="adv-badge">${a.level}</div>
      <div class="adv-overlay">
        <h3>${a.name}</h3>
        <p><i class="fas fa-map-marker-alt"></i> ${a.location}</p>
        <p class="price">${a.price}</p>
      </div>
    </div>`,
).join("");

// BARS
document.getElementById("bars-grid").innerHTML = BARS.map(
  (b) => `
    <div class="bar-card">
      <img src="${b.img}" alt="${b.name}" loading="lazy" />
      <div class="bar-overlay">
        <div>
          <h3>${b.name}</h3>
          <p>${b.type}</p>
        </div>
      </div>
    </div>`,
).join("");

// PACKAGES
document.getElementById("packages-grid").innerHTML = PACKAGES.map(
  (p) => `
    <div class="pkg-card ${p.featured ? "featured" : ""}">
      ${p.featured ? '<div class="pkg-ribbon">Popular</div>' : ""}
      <div class="pkg-img"><img src="${p.img}" alt="${p.name}" loading="lazy" /></div>
      <div class="pkg-body">
        <h3>${p.name}</h3>
        <p>${p.dest} · ${p.duration}</p>
        <ul class="pkg-features">${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>
        <div class="pkg-footer">
          <div class="pkg-price">${p.price}<small>per person</small></div>
          <button class="btn-pkg">Book Now</button>
        </div>
      </div>
    </div>`,
).join("");

// GUIDES
document.getElementById("guides-grid").innerHTML = GUIDES.map(
  (g) => `
    <div class="guide-card">
      <img class="guide-avatar" src="${g.img}" alt="${g.name}" loading="lazy" />
      <h3>${g.name}</h3>
      <p class="specialty">${g.specialty}</p>
      <p class="langs">🌐 ${g.langs}</p>
      <p class="rating">${g.rating}</p>
      <p class="guide-rate">${g.rate}</p>
    </div>`,
).join("");

// GALLERY
document.getElementById("gallery-grid").innerHTML = GALLERY_IMGS.map(
  (img) => `
    <div class="gallery-item">
      <img src="${img}" alt="Travel Photo" loading="lazy" />
      <div class="gallery-hover"><i class="fas fa-expand"></i></div>
    </div>`,
).join("");

// TESTIMONIALS
document.getElementById("testimonials-grid").innerHTML = TESTIMONIALS.map(
  (t) => `
    <div class="testi-card">
      <div class="quote">"</div>
      <p>${t.quote}</p>
      <div class="testi-author">
        <img src="${t.img}" alt="${t.name}" loading="lazy" />
        <div>
          <h4>${t.name}</h4>
          <span>${t.location}</span>
        </div>
      </div>
    </div>`,
).join("");
