/**
 * xcorp Design System — App Controller
 * Handles rendering, search, copy, theme toggle, import/export, sidebar navigation
 */

(function () {
  'use strict';

  const TOKENS = window.XCORP_TOKENS;
  const COPY_ICON = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>';

  // ── DOM refs ──
  const toast = document.getElementById('ds-toast');
  const toastText = document.getElementById('toast-text');
  const searchInput = document.getElementById('search-input');
  const btnExport = document.getElementById('btn-export-json');
  const btnImport = document.getElementById('btn-import-json');
  const btnTheme = document.getElementById('btn-theme');
  const themeLabel = document.getElementById('theme-label');
  const iconSun = document.getElementById('icon-sun');
  const iconMoon = document.getElementById('icon-moon');
  const importModal = document.getElementById('import-modal');
  const modalClose = document.getElementById('modal-close');
  const modalPickFile = document.getElementById('modal-pick-file');
  const modalApply = document.getElementById('modal-apply');
  const jsonTextarea = document.getElementById('json-textarea');
  const jsonFileInput = document.getElementById('json-file-input');
  const sidebarLinks = document.querySelectorAll('.ds-sidebar-link');

  // ── Toast ──
  let toastTimer;
  function showToast(msg) {
    clearTimeout(toastTimer);
    toastText.textContent = msg;
    toast.classList.add('show');
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  // ── Copy to clipboard ──
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied: ${text}`);
    } catch {
      // Fallback
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(`Copied: ${text}`);
    }
  }

  // ── Render Color Card ──
  function renderColorCard(token, tier) {
    const card = document.createElement('div');
    card.className = 'ds-color-card';
    card.dataset.name = token.name.toLowerCase();
    card.dataset.hex = (token.hex || '').toLowerCase();
    card.dataset.label = (token.label || '').toLowerCase();
    card.dataset.usage = (token.usage || '').toLowerCase();

    const tierLabel = tier === 1 ? 'T1 · Primitive' : tier === 2 ? 'T2 · Semantic' : 'T3 · Component';

    card.innerHTML = `
      <div class="ds-color-swatch" style="background-color:${token.hex}" data-hex="${token.hex}"></div>
      <div class="ds-color-info">
        <div class="ds-color-meta">
          <span class="ds-color-tier">${tierLabel}</span>
          <button class="ds-color-hex" data-copy="${token.hex}">${COPY_ICON}${token.hex}</button>
        </div>
        <div class="ds-color-name">${token.name}</div>
        <div class="ds-color-label">${token.label || ''}</div>
        <div class="ds-color-usage">${token.usage || ''}</div>
      </div>
    `;

    // Events
    card.querySelector('.ds-color-swatch').addEventListener('click', () => copyText(token.hex));
    card.querySelector('.ds-color-hex').addEventListener('click', () => copyText(token.hex));

    return card;
  }

  // ── Render Shadow Card ──
  function renderShadowCard(token) {
    const card = document.createElement('div');
    card.className = 'ds-shadow-card';
    card.innerHTML = `
      <div class="ds-shadow-preview" style="box-shadow:${token.value}"></div>
      <div class="ds-shadow-name">${token.name}</div>
      <div class="ds-shadow-value" data-copy="${token.value}">${token.value}</div>
    `;
    card.querySelector('.ds-shadow-value').addEventListener('click', () => copyText(token.value));
    return card;
  }

  // ── Render Typography Card ──
  function renderTypographyCard(token) {
    const card = document.createElement('div');
    card.className = 'ds-type-card';

    let fontFam = token.name;
    if (fontFam === 'Plus Jakarta Sans') fontFam = "'Plus Jakarta Sans', sans-serif";
    else if (fontFam === 'Inter') fontFam = "'Inter', sans-serif";
    else if (fontFam === 'Fira Code') fontFam = "'Fira Code', monospace";

    card.innerHTML = `
      <div class="ds-type-preview">
        <div class="ds-type-sample" style="font-family:${fontFam}">${token.sample}</div>
      </div>
      <div class="ds-type-info">
        <div class="ds-type-detail">
          <div class="ds-type-detail-label">Family</div>
          <div class="ds-type-detail-value">${token.name}</div>
        </div>
        <div class="ds-type-detail">
          <div class="ds-type-detail-label">Role</div>
          <div class="ds-type-detail-value">${token.role}</div>
        </div>
        <div class="ds-type-detail">
          <div class="ds-type-detail-label">Weights</div>
          <div class="ds-type-detail-value">${token.weights}</div>
        </div>
        <div class="ds-type-detail">
          <div class="ds-type-detail-label">Usage</div>
          <div class="ds-type-detail-value">${token.usage}</div>
        </div>
      </div>
    `;
    return card;
  }

  // ── Render Gradient Card ──
  function renderGradientCard(token) {
    const card = document.createElement('div');
    card.className = 'ds-gradient-card';
    card.innerHTML = `
      <div class="ds-gradient-preview" style="background:${token.css}" data-css="${token.css}"></div>
      <div class="ds-gradient-info">
        <div class="ds-gradient-name">${token.name}</div>
        <div class="ds-gradient-css">${token.css}</div>
      </div>
    `;
    card.querySelector('.ds-gradient-preview').addEventListener('click', () => copyText(token.css));
    return card;
  }

  // ── Helper to convert css object to inline style string ──
  function objectToStyleString(cssObj) {
    if (!cssObj) return '';
    return Object.entries(cssObj)
      .map(([prop, val]) => {
        const kebabProp = prop.replace(/[A-Z]/g, match => `-${match.toLowerCase()}`);
        return `${kebabProp}: ${val}`;
      })
      .join('; ');
  }

  // ── Render Type Scale Row ──
  function renderTypeScaleRow(token) {
    const row = document.createElement('div');
    row.className = 'ds-ts-row';

    let fontFam = token.family;
    if (fontFam === 'Plus Jakarta Sans') fontFam = "'Plus Jakarta Sans', sans-serif";
    else if (fontFam === 'Inter') fontFam = "'Inter', sans-serif";
    else if (fontFam === 'Fira Code') fontFam = "'Fira Code', monospace";

    const styleStr = `font-family:${fontFam}; font-size:${token.size}; font-weight:${token.weight}; line-height:${token.lineHeight}; letter-spacing:${token.letterSpacing || 'normal'};`;

    row.innerHTML = `
      <div class="ds-ts-preview">
        <div class="ds-ts-sample" style="${styleStr}">xcorp Design System</div>
      </div>
      <div class="ds-ts-specs">
        <div class="ds-ts-name">${token.name}</div>
        <div class="ds-ts-spec">
          <span class="ds-ts-spec-label">Size</span>
          <span class="ds-ts-spec-value">${token.size}</span>
        </div>
        <div class="ds-ts-spec">
          <span class="ds-ts-spec-label">Weight</span>
          <span class="ds-ts-spec-value">${token.weight}</span>
        </div>
        <div class="ds-ts-spec">
          <span class="ds-ts-spec-label">Height</span>
          <span class="ds-ts-spec-value">${token.lineHeight}</span>
        </div>
        <div class="ds-ts-spec">
          <span class="ds-ts-spec-label">Track</span>
          <span class="ds-ts-spec-value">${token.letterSpacing || '0'}</span>
        </div>
        <div class="ds-ts-element">${token.element}</div>
        <div class="ds-ts-usage">${token.usage}</div>
      </div>
    `;
    return row;
  }

  // ── Render Badge Card ──
  function renderBadgeCard(token) {
    const card = document.createElement('div');
    card.className = 'ds-comp-card';
    const styleStr = objectToStyleString(token.css);

    card.innerHTML = `
      <div class="ds-comp-preview">
        <span class="ds-live-badge" style="${styleStr}">${token.sampleText}</span>
      </div>
      <div class="ds-comp-info">
        <div class="ds-comp-header">
          <div class="ds-comp-label">${token.label}</div>
          <div class="ds-comp-name">${token.name}</div>
          <div class="ds-comp-desc">${token.description}</div>
        </div>
        <div class="ds-comp-specs">
          <div class="ds-comp-spec">
            <span class="ds-comp-spec-label">Size</span>
            <span class="ds-comp-spec-value">${token.css.fontSize || '11px'}</span>
          </div>
          <div class="ds-comp-spec">
            <span class="ds-comp-spec-label">Weight</span>
            <span class="ds-comp-spec-value">${token.css.fontWeight || '600'}</span>
          </div>
          <div class="ds-comp-spec">
            <span class="ds-comp-spec-label">Radius</span>
            <span class="ds-comp-spec-value">${token.css.borderRadius || '999px'}</span>
          </div>
        </div>
      </div>
    `;
    return card;
  }

  // ── Render Button Card ──
  function renderButtonCard(token) {
    const card = document.createElement('div');
    card.className = 'ds-comp-card';

    const previewClass = token.darkBg ? 'ds-comp-preview dark-bg' : 'ds-comp-preview';
    const styleStr = objectToStyleString(token.css);
    const hasIcon = token.icon ? `<span style="margin-left:6px">${token.icon}</span>` : '';

    card.innerHTML = `
      <div class="${previewClass}">
        <button class="ds-live-btn" style="${styleStr}">
          <span>${token.sampleText}</span>
          ${hasIcon}
        </button>
      </div>
      <div class="ds-comp-info">
        <div class="ds-comp-header">
          <div class="ds-comp-label">${token.label}</div>
          <div class="ds-comp-name">${token.name}</div>
          <div class="ds-comp-desc">${token.description}</div>
        </div>
        <div class="ds-comp-specs">
          <div class="ds-comp-spec">
            <span class="ds-comp-spec-label">Size</span>
            <span class="ds-comp-spec-value">${token.css.fontSize || '15px'}</span>
          </div>
          <div class="ds-comp-spec">
            <span class="ds-comp-spec-label">Weight</span>
            <span class="ds-comp-spec-value">${token.css.fontWeight || '600'}</span>
          </div>
          <div class="ds-comp-spec">
            <span class="ds-comp-spec-label">Padding</span>
            <span class="ds-comp-spec-value">${token.css.padding || '14px 26px'}</span>
          </div>
        </div>
      </div>
    `;

    const btn = card.querySelector('.ds-live-btn');
    if (btn && token.hover) {
      btn.addEventListener('mouseenter', () => {
        Object.assign(btn.style, token.hover);
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.cssText = styleStr;
      });
    }
    return card;
  }

  // ── Render Input Card ──
  function renderInputCard(token) {
    const card = document.createElement('div');
    card.className = 'ds-comp-card';

    const styleStr = objectToStyleString(token.css);
    let labelHtml = '';
    let errorHtml = '';

    if (token.labelText) {
      const labelStyle = `font-size: ${token.labelCss?.fontSize || '13px'}; font-weight: ${token.labelCss?.fontWeight || '600'}; color: var(--ds-text); margin-bottom: ${token.labelCss?.marginBottom || '6px'};`;
      labelHtml = `<label class="ds-live-input-label" style="${labelStyle}">${token.labelText}</label>`;
    }

    if (token.errorMsg) {
      errorHtml = `<div class="ds-live-input-error-msg">${token.errorMsg}</div>`;
    }

    let inputElHtml = '';
    if (token.suffix) {
      inputElHtml = `
        <div class="ds-live-domain-wrap" style="${styleStr}">
          <input class="ds-live-input" type="text" placeholder="${token.placeholder}" />
          <span class="ds-live-domain-suffix">${token.suffix}</span>
        </div>
      `;
    } else {
      inputElHtml = `<input class="ds-live-input" type="text" placeholder="${token.placeholder}" style="${styleStr}" />`;
    }

    card.innerHTML = `
      <div class="ds-comp-preview">
        <div class="ds-live-input-wrap">
          ${labelHtml}
          ${inputElHtml}
          ${errorHtml}
        </div>
      </div>
      <div class="ds-comp-info">
        <div class="ds-comp-header">
          <div class="ds-comp-label">${token.label}</div>
          <div class="ds-comp-name">${token.name}</div>
          <div class="ds-comp-desc">${token.description}</div>
        </div>
        <div class="ds-comp-specs">
          <div class="ds-comp-spec">
            <span class="ds-comp-spec-label">Size</span>
            <span class="ds-comp-spec-value">${token.css.fontSize || '14px'}</span>
          </div>
          <div class="ds-comp-spec">
            <span class="ds-comp-spec-label">Border</span>
            <span class="ds-comp-spec-value">${token.css.border || '1px solid'}</span>
          </div>
          <div class="ds-comp-spec">
            <span class="ds-comp-spec-label">Radius</span>
            <span class="ds-comp-spec-value">${token.css.borderRadius || '8px'}</span>
          </div>
        </div>
      </div>
    `;

    const input = card.querySelector('input');
    const focusTarget = token.suffix ? card.querySelector('.ds-live-domain-wrap') : input;

    if (input && focusTarget && token.focus) {
      input.addEventListener('focus', () => {
        Object.assign(focusTarget.style, token.focus);
      });
      input.addEventListener('blur', () => {
        focusTarget.style.cssText = styleStr;
      });
    }
    return card;
  }

  // ── Render All ──
  function renderAll() {
    // Color sections (Tier 1)
    const tier1Sections = {
      neutral: 1,
      brand: 1,
      status: 1,
      extended: 1,
    };
    // Color sections (Tier 2)
    const tier2Sections = {
      background: 2,
      text: 2,
      border: 2,
      'accent-sem': 2,
      feedback: 2,
    };

    const allColorSections = { ...tier1Sections, ...tier2Sections };
    let totalColorTokens = 0;

    for (const [key, tier] of Object.entries(allColorSections)) {
      const grid = document.getElementById(`grid-${key}`);
      if (!grid || !TOKENS[key]) continue;
      grid.innerHTML = '';
      TOKENS[key].forEach(t => {
        grid.appendChild(renderColorCard(t, tier));
        totalColorTokens++;
      });
    }

    // Shadows
    const shadowGrid = document.getElementById('grid-shadows');
    if (shadowGrid && TOKENS.shadows) {
      shadowGrid.innerHTML = '';
      TOKENS.shadows.forEach(t => shadowGrid.appendChild(renderShadowCard(t)));
    }

    // Typography
    const typeGrid = document.getElementById('grid-typography');
    if (typeGrid && TOKENS.typography) {
      typeGrid.innerHTML = '';
      TOKENS.typography.forEach(t => typeGrid.appendChild(renderTypographyCard(t)));
    }

    // Type Scale
    const typeScaleGrid = document.getElementById('grid-typescale');
    if (typeScaleGrid && TOKENS.typescale) {
      typeScaleGrid.innerHTML = '';
      TOKENS.typescale.forEach(t => typeScaleGrid.appendChild(renderTypeScaleRow(t)));
    }

    // Gradients
    const gradGrid = document.getElementById('grid-gradients');
    if (gradGrid && TOKENS.gradients) {
      gradGrid.innerHTML = '';
      TOKENS.gradients.forEach(t => gradGrid.appendChild(renderGradientCard(t)));
    }

    // Badges
    const badgeGrid = document.getElementById('grid-badges');
    if (badgeGrid && TOKENS.badges) {
      badgeGrid.innerHTML = '';
      TOKENS.badges.forEach(t => badgeGrid.appendChild(renderBadgeCard(t)));
    }

    // Buttons
    const buttonGrid = document.getElementById('grid-buttons');
    if (buttonGrid && TOKENS.buttons) {
      buttonGrid.innerHTML = '';
      TOKENS.buttons.forEach(t => buttonGrid.appendChild(renderButtonCard(t)));
    }

    // Inputs
    const inputGrid = document.getElementById('grid-inputs');
    if (inputGrid && TOKENS.inputs) {
      inputGrid.innerHTML = '';
      TOKENS.inputs.forEach(t => inputGrid.appendChild(renderInputCard(t)));
    }

    // Stats
    const totalTokens = totalColorTokens
      + (TOKENS.shadows ? TOKENS.shadows.length : 0)
      + (TOKENS.typography ? TOKENS.typography.length : 0)
      + (TOKENS.typescale ? TOKENS.typescale.length : 0)
      + (TOKENS.gradients ? TOKENS.gradients.length : 0)
      + (TOKENS.badges ? TOKENS.badges.length : 0)
      + (TOKENS.buttons ? TOKENS.buttons.length : 0)
      + (TOKENS.inputs ? TOKENS.inputs.length : 0);

    document.getElementById('stat-total').textContent = totalTokens;
    document.getElementById('stat-colors').textContent = totalColorTokens;
    document.getElementById('stat-shadows').textContent = TOKENS.shadows ? TOKENS.shadows.length : 0;
    document.getElementById('stat-typography').textContent = TOKENS.typography ? TOKENS.typography.length : 0;
  }

  // ── Search/Filter ──
  function filterTokens(query) {
    const q = query.toLowerCase().trim();
    document.querySelectorAll('.ds-color-card').forEach(card => {
      if (!q) {
        card.classList.remove('hidden');
        return;
      }
      const match = card.dataset.name.includes(q)
        || card.dataset.hex.includes(q)
        || card.dataset.label.includes(q)
        || card.dataset.usage.includes(q);
      card.classList.toggle('hidden', !match);
    });
  }

  searchInput.addEventListener('input', e => filterTokens(e.target.value));

  // ⌘K shortcut
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      searchInput.focus();
    }
    if (e.key === 'Escape') {
      searchInput.value = '';
      filterTokens('');
      searchInput.blur();
      // close modal
      importModal.style.display = 'none';
    }
  });

  // ── Theme Toggle ──
  let isDark = true;

  function applyTheme() {
    document.body.classList.toggle('light', !isDark);
    if (isDark) {
      iconSun.style.display = '';
      iconMoon.style.display = 'none';
      themeLabel.textContent = 'Light Mode';
    } else {
      iconSun.style.display = 'none';
      iconMoon.style.display = '';
      themeLabel.textContent = 'Dark Mode';
    }
    localStorage.setItem('xcorp-ds-theme', isDark ? 'dark' : 'light');
  }

  // Restore saved theme
  const savedTheme = localStorage.getItem('xcorp-ds-theme');
  if (savedTheme === 'light') {
    isDark = false;
    applyTheme();
  }

  btnTheme.addEventListener('click', () => {
    isDark = !isDark;
    applyTheme();
  });

  // ── Sidebar Navigation ──
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id.replace('section-', '');
        sidebarLinks.forEach(link => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      }
    });
  }, {
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0
  });

  document.querySelectorAll('.ds-section').forEach(s => observer.observe(s));

  // ── Export Figma Tokens JSON ──
  function buildFigmaTokensJSON() {
    const output = {
      xcorp: {
        primitive: {},
        semantic: {},
        component: {}
      }
    };

    // Primitives
    const primGroups = ['neutral', 'brand', 'status', 'extended'];
    primGroups.forEach(group => {
      if (!TOKENS[group]) return;
      output.xcorp.primitive[group] = {};
      TOKENS[group].forEach(t => {
        output.xcorp.primitive[group][t.name] = {
          value: t.hex,
          type: 'color',
          description: `${t.label}. ${t.usage}`
        };
      });
    });

    // Semantic
    const semGroups = ['background', 'text', 'border', 'accent-sem', 'feedback'];
    semGroups.forEach(group => {
      if (!TOKENS[group]) return;
      const key = group === 'accent-sem' ? 'accent' : group;
      output.xcorp.semantic[key] = {};
      TOKENS[group].forEach(t => {
        output.xcorp.semantic[key][t.name] = {
          value: t.hex,
          type: 'color',
          description: `${t.label}. ${t.usage}`
        };
      });
    });

    // Shadows
    if (TOKENS.shadows) {
      output.xcorp.component.shadow = {};
      TOKENS.shadows.forEach(t => {
        output.xcorp.component.shadow[t.name] = {
          value: t.value,
          type: 'boxShadow',
          description: t.label
        };
      });
    }

    // Typography
    if (TOKENS.typography) {
      output.xcorp.component.typography = {};
      TOKENS.typography.forEach(t => {
        output.xcorp.component.typography[t.name.toLowerCase().replace(/\s+/g, '-')] = {
          value: {
            fontFamily: t.name,
            fontWeight: t.weights.split(',')[0].trim(),
          },
          type: 'typography',
          description: `${t.role}. ${t.usage}`
        };
      });
    }

    // Gradients
    if (TOKENS.gradients) {
      output.xcorp.component.gradient = {};
      TOKENS.gradients.forEach(t => {
        output.xcorp.component.gradient[t.name] = {
          value: t.css,
          type: 'other',
          description: `${t.label}. ${t.usage}`
        };
      });
    }

    return output;
  }

  btnExport.addEventListener('click', () => {
    const json = JSON.stringify(buildFigmaTokensJSON(), null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'xcorp-figma-tokens.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Downloaded figma-tokens.json');
  });

  // ── Import Modal ──
  btnImport.addEventListener('click', () => {
    importModal.style.display = '';
    jsonTextarea.value = '';
    jsonTextarea.focus();
  });

  modalClose.addEventListener('click', () => {
    importModal.style.display = 'none';
  });

  importModal.addEventListener('click', e => {
    if (e.target === importModal) importModal.style.display = 'none';
  });

  modalPickFile.addEventListener('click', () => {
    jsonFileInput.click();
  });

  jsonFileInput.addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      jsonTextarea.value = ev.target.result;
    };
    reader.readAsText(file);
    jsonFileInput.value = '';
  });

  modalApply.addEventListener('click', () => {
    const raw = jsonTextarea.value.trim();
    if (!raw) {
      showToast('Vui lòng paste JSON hoặc chọn file.');
      return;
    }
    try {
      const data = JSON.parse(raw);
      applyImportedTokens(data);
      importModal.style.display = 'none';
      showToast('Tokens imported successfully!');
    } catch (err) {
      showToast('Invalid JSON: ' + err.message);
    }
  });

  // ── Apply Imported Tokens ──
  function applyImportedTokens(data) {
    // Try to parse common Figma Token Studio formats
    // Format 1: { groupName: { tokenName: { value, type, description } } }
    // Format 2: { xcorp: { primitive: { ... }, semantic: { ... } } }

    function extractColors(obj, targetArray) {
      for (const [key, val] of Object.entries(obj)) {
        if (val && typeof val === 'object' && val.value && val.type === 'color') {
          targetArray.push({
            name: key,
            hex: val.value,
            label: val.description || '',
            usage: val.description || ''
          });
        } else if (val && typeof val === 'object' && !val.value) {
          // Nested group
          extractColors(val, targetArray);
        }
      }
    }

    // Find the root — could be wrapped in a project name
    let root = data;
    const keys = Object.keys(data);
    if (keys.length === 1 && typeof data[keys[0]] === 'object' && !data[keys[0]].value) {
      root = data[keys[0]];
    }

    // Try to extract into existing categories or create a new "imported" section
    const importedColors = [];
    extractColors(root, importedColors);

    if (importedColors.length > 0) {
      // Add to extended palette
      TOKENS.extended = [...TOKENS.extended, ...importedColors];
      renderAll();
      showToast(`Imported ${importedColors.length} color tokens!`);
    } else {
      showToast('No color tokens found in JSON.');
    }
  }

  // ── Init ──
  renderAll();

})();
