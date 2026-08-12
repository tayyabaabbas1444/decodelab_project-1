// ===========================================================
// Trailhead — basic state management & interactivity
// ===========================================================

// ---- Mobile nav toggle ----
const navToggle = document.getElementById('navToggle');
const primaryNav = document.getElementById('primaryNav');

navToggle.addEventListener('click', () => {
  const isOpen = primaryNav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

// ---- Trail grid (index.html only) ----
const trailGrid = document.getElementById('trailGrid');

if (trailGrid) {
  // Trail data (would come from an API in a real app)
  const trails = [
    { name: 'Ridgeline Loop', distance: 4.2, difficulty: 'easy', notes: 'Well-shaded, great for beginners.' },
    { name: 'Copper Basin Trail', distance: 7.8, difficulty: 'moderate', notes: 'Rocky in the last mile — bring poles.' },
    { name: "Widow's Peak", distance: 11.3, difficulty: 'hard', notes: 'Exposed ridge, check weather first.' },
    { name: 'Cedar Hollow', distance: 2.5, difficulty: 'easy', notes: 'Family-friendly loop by the creek.' },
    { name: 'Granite Spine', distance: 9.1, difficulty: 'hard', notes: 'Scrambling required near the summit.' },
    { name: 'Fern Gully Path', distance: 5.6, difficulty: 'moderate', notes: 'Muddy after rain, otherwise easy footing.' },
  ];

  const state = {
    activeDifficulties: new Set(['easy', 'moderate', 'hard']),
    sortBy: 'name',
  };

  const resultCount = document.getElementById('resultCount');
  const difficultyFilters = document.querySelectorAll('.difficulty-filter');
  const sortRadios = document.querySelectorAll('input[name="sort"]');

  function render() {
    const filtered = trails
      .filter(t => state.activeDifficulties.has(t.difficulty))
      .sort((a, b) => {
        if (state.sortBy === 'distance') return a.distance - b.distance;
        return a.name.localeCompare(b.name);
      });

    trailGrid.innerHTML = filtered.map(t => `
      <article class="trail-card">
        <span class="badge badge-${t.difficulty}">${t.difficulty}</span>
        <h3>${t.name}</h3>
        <p>${t.notes}</p>
        <div class="trail-meta">
          <span>${t.distance} mi</span>
        </div>
      </article>
    `).join('');

    resultCount.textContent = filtered.length;
  }

  difficultyFilters.forEach(checkbox => {
    checkbox.addEventListener('change', () => {
      if (checkbox.checked) {
        state.activeDifficulties.add(checkbox.value);
      } else {
        state.activeDifficulties.delete(checkbox.value);
      }
      render();
    });
  });

  sortRadios.forEach(radio => {
    radio.addEventListener('change', () => {
      if (radio.checked) {
        state.sortBy = radio.value;
        render();
      }
    });
  });

  render();
}

// ---- Saved trails (saved.html only) ----
const savedGrid = document.getElementById('savedGrid');

if (savedGrid) {
  let savedTrails = [
    { name: 'Ridgeline Loop', distance: 4.2, difficulty: 'easy' },
    { name: "Widow's Peak", distance: 11.3, difficulty: 'hard' },
  ];

  const emptyState = document.getElementById('emptyState');

  function renderSaved() {
    emptyState.hidden = savedTrails.length > 0;

    savedGrid.innerHTML = savedTrails.map((t, i) => `
      <article class="trail-card">
        <span class="badge badge-${t.difficulty}">${t.difficulty}</span>
        <h3>${t.name}</h3>
        <div class="trail-meta">
          <span>${t.distance} mi</span>
        </div>
        <button class="btn btn-outline btn-unsave" data-index="${i}">Remove</button>
      </article>
    `).join('');

    savedGrid.querySelectorAll('.btn-unsave').forEach(btn => {
      btn.addEventListener('click', () => {
        const index = Number(btn.dataset.index);
        savedTrails = savedTrails.filter((_, i) => i !== index);
        renderSaved();
      });
    });
  }

  renderSaved();
}

// ---- Login form (login.html only) ----
const loginForm = document.getElementById('loginForm');

if (loginForm) {
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');
  const formStatus = document.getElementById('formStatus');

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    if (!emailInput.validity.valid) {
      emailError.textContent = 'Enter a valid email address.';
      isValid = false;
    } else {
      emailError.textContent = '';
    }

    if (!passwordInput.validity.valid) {
      passwordError.textContent = 'Password must be at least 8 characters.';
      isValid = false;
    } else {
      passwordError.textContent = '';
    }

    formStatus.textContent = isValid
      ? 'Logged in successfully.'
      : 'Please fix the highlighted fields.';
  });
}