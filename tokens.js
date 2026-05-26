/**
 * xcorp Design Tokens
 * Source of truth — extracted from xcorp-merged.html
 * Organized by Tier: Primitive → Semantic → Component
 */

const XCORP_TOKENS = {

  // ============================================================
  // TIER 1 — PRIMITIVES (never use directly in UI)
  // ============================================================
  neutral: [
    { name: 'white',     hex: '#FFFFFF', label: 'Pure white',       usage: 'Nền sáng tuyệt đối, text trên nút primary.' },
    { name: 'gray-50',   hex: '#FAFBFC', label: 'Off white',        usage: 'Nền tertiary, bg-tertiary. Rất nhạt.' },
    { name: 'gray-100',  hex: '#F7F8FA', label: 'Near white',       usage: 'Nền secondary, bg-secondary. Section stripe.' },
    { name: 'gray-200',  hex: '#F4F4F5', label: 'Soft surface',     usage: 'Gốc của bg nhẹ, hover states.' },
    { name: 'gray-300',  hex: '#E5E7EB', label: 'Default border',   usage: 'Border mặc định cho cards, inputs, dividers.' },
    { name: 'gray-400',  hex: '#D1D5DB', label: 'Strong border',    usage: 'Border nhấn, border-strong. Separators.' },
    { name: 'gray-500',  hex: '#9CA3AF', label: 'Muted text',       usage: 'Text muted — captions, timestamps, labels phụ.' },
    { name: 'gray-600',  hex: '#6B7280', label: 'Secondary text',   usage: 'Text secondary — body text, nav links.' },
    { name: 'gray-700',  hex: '#475569', label: 'Mid tone',         usage: 'Text trung bình, icons, microcopy.' },
    { name: 'gray-800',  hex: '#334155', label: 'Dark mid',         usage: 'Dark text trên nền sáng, headings phụ.' },
    { name: 'gray-900',  hex: '#1E293B', label: 'Deep dark',        usage: 'Hero dark overlays, sidebar dark mode.' },
    { name: 'gray-950',  hex: '#111827', label: 'Near black',       usage: 'Text primary — headings, body text chính.' },
    { name: 'navy-900',  hex: '#0F172A', label: 'Navy deepest',     usage: 'Hero backgrounds, footer dark zones.' },
    { name: 'navy-800',  hex: '#0D2545', label: 'Navy surface',     usage: 'Hero gradient mid-point.' },
    { name: 'navy-950',  hex: '#061529', label: 'Navy abyss',       usage: 'Hero gradient start/end — darkest point.' },
  ],

  brand: [
    { name: 'brand-blue',      hex: '#1E6FD9', label: 'Primary brand',     usage: 'Accent chính — buttons, links, focus ring, CTA.' },
    { name: 'brand-blue-dark', hex: '#1558B0', label: 'Brand hover',       usage: 'Hover state cho primary buttons.' },
    { name: 'brand-blue-deep', hex: '#1D4ED8', label: 'Deep blue',         usage: 'Darker accent cho emphasis elements.' },
    { name: 'brand-blue-700',  hex: '#1E40AF', label: 'Blue 700',          usage: 'Deep brand accents, pressed states.' },
    { name: 'brand-blue-500',  hex: '#2563EB', label: 'Vivid blue',        usage: 'Lighter brand blue, secondary CTA.' },
    { name: 'brand-blue-400',  hex: '#60A5FA', label: 'Sky blue',          usage: 'Info status, hero gradient, heading highlight.' },
    { name: 'brand-blue-300',  hex: '#93C5FD', label: 'Soft blue',         usage: 'Badge text trên nền tối, hero badge color.' },
    { name: 'brand-orange',    hex: '#F07030', label: 'Brand orange',      usage: 'Accent phụ xcorp — logo, highlights, CTA phụ.' },
    { name: 'accent-light',    hex: '#EFF6FF', label: 'Accent light bg',   usage: 'Background nhạt cho active states, chips, badges.' },
    { name: 'accent-bg-soft',  hex: '#EBF5FF', label: 'Accent bg soft',    usage: 'Tinted background cho panels, feature cards.' },
  ],

  status: [
    { name: 'success',       hex: '#10B981', label: 'Success / Done',    usage: 'Trạng thái hoàn thành, checkmarks, positive.' },
    { name: 'success-light', hex: '#D1FAE5', label: 'Success bg',        usage: 'Background cho success alerts, badges.' },
    { name: 'success-dark',  hex: '#059669', label: 'Success deep',      usage: 'Success đậm — HR icon, positive metrics.' },
    { name: 'warning',       hex: '#F59E0B', label: 'Warning',           usage: 'Warning alerts, caution states.' },
    { name: 'warning-light', hex: '#FEF3C7', label: 'Warning bg',        usage: 'Background cho warning alerts.' },
    { name: 'warning-dark',  hex: '#D97706', label: 'Warning deep',      usage: 'Warning đậm — text trên nền sáng.' },
    { name: 'danger',        hex: '#EF4444', label: 'Danger / Error',    usage: 'Error states, destructive actions, bug status.' },
    { name: 'danger-light',  hex: '#FEE2E2', label: 'Danger bg',         usage: 'Background cho error/danger alerts.' },
    { name: 'danger-dark',   hex: '#DC2626', label: 'Danger deep',       usage: 'Destructive buttons, critical warnings.' },
    { name: 'info',          hex: '#60A5FA', label: 'Info',              usage: 'Informational badges, feature icons.' },
  ],

  extended: [
    { name: 'purple',       hex: '#6366F1', label: 'Indigo / Purple',   usage: 'Secondary accent — feature highlights, gradients.' },
    { name: 'purple-light', hex: '#EEF2FF', label: 'Purple bg',         usage: 'Background cho purple badges, chips.' },
    { name: 'violet-600',   hex: '#7C3AED', label: 'Violet',            usage: 'Gradient endpoint, decorators, secondary brand.' },
    { name: 'slate-blue',   hex: '#64748B', label: 'Slate',             usage: 'Microcopy, secondary text trong dark contexts.' },
    { name: 'slate-200',    hex: '#E2E8F0', label: 'Slate light',       usage: 'Light borders, dark mode button text.' },
    { name: 'slate-100',    hex: '#F1F5F9', label: 'Slate lightest',    usage: 'Subtle background tints.' },
    { name: 'slate-400',    hex: '#94A3B8', label: 'Slate mid',         usage: 'Hero subheading text.' },
    { name: 'slate-500',    hex: '#CBD5E1', label: 'Slate border',      usage: 'Light mode border alternative.' },
  ],

  // ============================================================
  // TIER 2 — SEMANTIC (use these in UI code)
  // ============================================================
  background: [
    { name: 'bg-primary',   hex: '#FFFFFF',  label: 'Page background',   usage: 'var(--bg-primary). Nền chính toàn site.', variable: '--bg-primary' },
    { name: 'bg-secondary', hex: '#F7F8FA',  label: 'Stripe / Section',  usage: 'var(--bg-secondary). Alternating sections.', variable: '--bg-secondary' },
    { name: 'bg-tertiary',  hex: '#FAFBFC',  label: 'Subtle surface',    usage: 'var(--bg-tertiary). Surface rất nhạt.', variable: '--bg-tertiary' },
    { name: 'bg-card',      hex: '#FFFFFF',  label: 'Card surface',      usage: 'var(--bg-card). Nền cho cards, panels.', variable: '--bg-card' },
    { name: 'accent-light', hex: '#EFF6FF',  label: 'Active highlight',  usage: 'var(--accent-light). Bg cho active nav, selected.', variable: '--accent-light' },
    { name: 'accent-muted', hex: 'rgba(30,111,217,0.08)', label: 'Hover tint', usage: 'var(--accent-muted). Subtle accent tint.', variable: '--accent-muted' },
    { name: 'accent-strong', hex: 'rgba(30,111,217,0.15)', label: 'Active tint', usage: 'var(--accent-strong). Stronger accent bg.', variable: '--accent-strong' },
  ],

  text: [
    { name: 'text-primary',   hex: '#111827', label: 'Headings & body',   usage: 'var(--text-primary). Text đậm nhất.', variable: '--text-primary' },
    { name: 'text-secondary', hex: '#6B7280', label: 'Descriptions',      usage: 'var(--text-secondary). Body text phụ.', variable: '--text-secondary' },
    { name: 'text-muted',     hex: '#9CA3AF', label: 'Captions & labels', usage: 'var(--text-muted). Timestamps, eyebrows.', variable: '--text-muted' },
    { name: 'hero-text',      hex: '#F8FAFC', label: 'Hero headline',     usage: 'Text chính trong hero section (dark bg).', variable: null },
    { name: 'hero-subtext',   hex: '#94A3B8', label: 'Hero subheading',   usage: 'Subheading trong hero section.', variable: null },
  ],

  border: [
    { name: 'border-default', hex: '#E5E7EB', label: 'Default border',   usage: 'var(--border). Cards, inputs, dividers.', variable: '--border' },
    { name: 'border-strong',  hex: '#D1D5DB', label: 'Strong border',    usage: 'var(--border-strong). Hover/focus borders.', variable: '--border-strong' },
  ],

  'accent-sem': [
    { name: 'accent',       hex: '#1E6FD9', label: 'Primary accent',   usage: 'var(--accent). Buttons, links, focus rings.', variable: '--accent' },
    { name: 'accent-hover', hex: '#1558B0', label: 'Hover accent',     usage: 'var(--accent-hover). Hover state cho accent.', variable: '--accent-hover' },
  ],

  feedback: [
    { name: 'success',       hex: '#10B981', label: 'Success',         usage: 'var(--success). Done, approved, positive.', variable: '--success' },
    { name: 'success-light', hex: '#D1FAE5', label: 'Success bg',      usage: 'var(--success-light). Background success.', variable: '--success-light' },
    { name: 'warning',       hex: '#F59E0B', label: 'Warning',         usage: 'var(--warning). Caution, pending.', variable: '--warning' },
    { name: 'warning-light', hex: '#FEF3C7', label: 'Warning bg',      usage: 'var(--warning-light). Background warning.', variable: '--warning-light' },
    { name: 'danger',        hex: '#EF4444', label: 'Danger',          usage: 'var(--danger). Error, destructive.', variable: '--danger' },
    { name: 'danger-light',  hex: '#FEE2E2', label: 'Danger bg',       usage: 'var(--danger-light). Background danger.', variable: '--danger-light' },
    { name: 'purple',        hex: '#6366F1', label: 'Purple accent',   usage: 'var(--purple). Feature accent, secondary.', variable: '--purple' },
    { name: 'purple-light',  hex: '#EEF2FF', label: 'Purple bg',       usage: 'var(--purple-light). Background purple.', variable: '--purple-light' },
  ],

  // ============================================================
  // TIER 3 — COMPONENT
  // ============================================================
  shadows: [
    { name: 'shadow-sm', value: '0 1px 2px rgba(17, 24, 39, 0.05)',           label: 'Subtle', variable: '--shadow-sm' },
    { name: 'shadow-md', value: '0 4px 12px rgba(17, 24, 39, 0.06)',          label: 'Default', variable: '--shadow-md' },
    { name: 'shadow-lg', value: '0 20px 50px -20px rgba(17, 24, 39, 0.18)',   label: 'Elevated', variable: '--shadow-lg' },
    { name: 'shadow-xl', value: '0 30px 80px -30px rgba(17, 24, 39, 0.25)',   label: 'Dramatic', variable: '--shadow-xl' },
  ],

  typography: [
    {
      name: 'Plus Jakarta Sans',
      role: 'Display / Headings',
      weights: '400, 500, 600, 700, 800',
      usage: 'h1–h5, brand text, feature titles',
      sample: 'Plus Jakarta Sans'
    },
    {
      name: 'Inter',
      role: 'Body / UI',
      weights: '400, 500, 600, 700',
      usage: 'Body text, navigation, buttons, labels',
      sample: 'Inter — The quick brown fox jumps'
    },
    {
      name: 'Fira Code',
      role: 'Monospace / Code',
      weights: '400, 500',
      usage: 'Code blocks, token names, technical values',
      sample: 'Fira Code → const x = 42;'
    },
  ],

  gradients: [
    {
      name: 'hero-bg',
      css: 'linear-gradient(160deg, #061529 0%, #0D2545 45%, #061529 100%)',
      label: 'Hero Background',
      usage: 'Nền chính hero section. Deep navy gradient.'
    },
    {
      name: 'hero-glow',
      css: 'radial-gradient(ellipse 70% 55% at 65% 50%, rgba(30, 111, 217, 0.25) 0%, transparent 65%)',
      label: 'Hero Glow',
      usage: 'Radial glow overlay trên hero.'
    },
    {
      name: 'brand-mark',
      css: 'linear-gradient(135deg, #1E6FD9 0%, #6366F1 100%)',
      label: 'Brand Mark',
      usage: 'Logo mark, brand square gradient.'
    },
    {
      name: 'headline-highlight',
      css: 'linear-gradient(135deg, #60A5FA 0%, #A78BFA 100%)',
      label: 'Headline Highlight',
      usage: 'Gradient text cho hero headline keywords.'
    },
    {
      name: 'btn-primary-shadow',
      css: 'linear-gradient(180deg, rgba(30,111,217,0.3) 0%, rgba(30,111,217,0.35) 100%)',
      label: 'Button Shadow Tint',
      usage: 'Tinted shadow cho primary CTA buttons.'
    },
  ],

  // ============================================================
  // TYPE SCALE — Complete font-size + weight matrix
  // ============================================================
  typescale: [
    // Display / Hero
    {
      name: 'display-hero',
      family: 'Plus Jakarta Sans',
      size: 'clamp(38px, 5vw, 58px)',
      weight: 800,
      lineHeight: '1.06',
      letterSpacing: '-0.03em',
      usage: 'Hero h1 headline — trang chủ, landing pages. Fluid responsive sizing.',
      element: 'h1.headline'
    },
    {
      name: 'display-page',
      family: 'Plus Jakarta Sans',
      size: 'clamp(32px, 4vw, 42px)',
      weight: 800,
      lineHeight: '1.1',
      letterSpacing: '-0.02em',
      usage: 'Page-level h1 — product pages, use case pages. Large but smaller than hero.',
      element: 'h1 (product pages)'
    },
    // Heading levels
    {
      name: 'heading-1',
      family: 'Plus Jakarta Sans',
      size: '32px',
      weight: 800,
      lineHeight: '1.15',
      letterSpacing: '-0.02em',
      usage: 'Section h2 headings — feature sections, pricing header.',
      element: 'h2'
    },
    {
      name: 'heading-2',
      family: 'Plus Jakarta Sans',
      size: '24px',
      weight: 700,
      lineHeight: '1.2',
      letterSpacing: '-0.02em',
      usage: 'Sub-section headings — feature card titles, comparison headers. Gộp từ size 22px.',
      element: 'h3'
    },
    {
      name: 'heading-3',
      family: 'Plus Jakarta Sans',
      size: '18px',
      weight: 700,
      lineHeight: '1.3',
      letterSpacing: '-0.01em',
      usage: 'Card headings và subheadings chính. Gộp từ size 17px.',
      element: 'h3 (card), p.subhead'
    },
    // Body / Buttons
    {
      name: 'body-large',
      family: 'Inter',
      size: '16px',
      weight: 600,
      lineHeight: '1.6',
      letterSpacing: '0',
      usage: 'Large body text và button labels chính. Gộp từ size 15px.',
      element: 'p (feature), .btn'
    },
    {
      name: 'body-regular',
      family: 'Inter',
      size: '14px',
      weight: 500,
      lineHeight: '1.5',
      letterSpacing: '0',
      usage: 'Nav links, card body, form inputs, dropdown items.',
      element: '.nav-link, input'
    },
    // Small / Caption / Labels / Mono
    {
      name: 'small-utility',
      family: 'Inter',
      size: '12px',
      weight: 600,
      lineHeight: '1.4',
      letterSpacing: '0.06em',
      usage: 'Tất cả text phụ, captions, eyebrows, tags, và status badges. Gộp từ các size 9px, 10px, 11px làm mức tối thiểu 12px.',
      element: '.eyebrow, .badge, label, .inbox-tag'
    },
    {
      name: 'mono-default',
      family: 'Fira Code',
      size: '14px',
      weight: 400,
      lineHeight: '1.6',
      letterSpacing: '0',
      usage: 'Code blocks, technical code snippets.',
      element: 'code, .mono'
    },
    {
      name: 'mono-small',
      family: 'Fira Code',
      size: '12px',
      weight: 500,
      lineHeight: '1.5',
      letterSpacing: '0',
      usage: 'Token names, hex values, shadow values. Gộp từ size 10px làm mức tối thiểu 12px.',
      element: '.ds-color-name, .ds-color-hex'
    }
  ],

  // ============================================================
  // COMPONENTS — Badge, Button, Input
  // ============================================================
  badges: [
    {
      name: 'badge-default',
      label: 'Default',
      description: 'Badge accent mặc định — features, tags, section pills.',
      css: {
        background: 'var(--accent-light, #EFF6FF)',
        color: 'var(--accent, #1E6FD9)',
        padding: '5px 12px',
        borderRadius: '999px',
        fontSize: '12px',
        fontWeight: '600',
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
      },
      sampleText: 'Cascading OKRs',
    },
    {
      name: 'badge-purple',
      label: 'Purple',
      description: 'Badge phụ — secondary features, tech tags, decorators.',
      css: {
        background: 'var(--purple-light, #EEF2FF)',
        color: 'var(--purple, #6366F1)',
        padding: '5px 12px',
        borderRadius: '999px',
        fontSize: '12px',
        fontWeight: '600',
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
      },
      sampleText: 'Smart Search',
    },
    {
      name: 'badge-success',
      label: 'Success',
      description: 'Badge tích cực — done, approved, impact positive.',
      css: {
        background: 'var(--success-light, #D1FAE5)',
        color: 'var(--success, #10B981)',
        padding: '5px 12px',
        borderRadius: '999px',
        fontSize: '12px',
        fontWeight: '600',
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
      },
      sampleText: 'One-Click Approval',
    },
    {
      name: 'badge-warning',
      label: 'Warning',
      description: 'Badge cảnh báo — pending, caution, in-progress.',
      css: {
        background: 'var(--warning-light, #FEF3C7)',
        color: 'var(--warning, #F59E0B)',
        padding: '5px 12px',
        borderRadius: '999px',
        fontSize: '12px',
        fontWeight: '600',
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
      },
      sampleText: 'In Progress',
    },
    {
      name: 'badge-danger',
      label: 'Danger',
      description: 'Badge nguy hiểm — error, problem, blocked.',
      css: {
        background: 'var(--danger-light, #FEE2E2)',
        color: 'var(--danger, #EF4444)',
        padding: '5px 12px',
        borderRadius: '999px',
        fontSize: '12px',
        fontWeight: '600',
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
      },
      sampleText: 'The Problem',
    },
    {
      name: 'badge-inbox-urgent',
      label: 'Inbox Urgent',
      description: 'Tag trong inbox items — urgent priority.',
      css: {
        background: 'var(--danger-light, #FDECEA)',
        color: 'var(--danger, #C5221F)',
        padding: '2px 6px',
        borderRadius: '4px',
        fontSize: '12px',
        fontWeight: '700',
      },
      sampleText: 'URGENT',
    },
    {
      name: 'badge-inbox-approval',
      label: 'Inbox Approval',
      description: 'Tag trong inbox items — needs approval.',
      css: {
        background: 'var(--purple-light, #EDE7F6)',
        color: 'var(--purple, #5E35B1)',
        padding: '2px 6px',
        borderRadius: '4px',
        fontSize: '12px',
        fontWeight: '700',
      },
      sampleText: 'APPROVAL',
    },
  ],

  buttons: [
    {
      name: 'btn-primary',
      label: 'Primary',
      description: 'CTA chính — "Start free trial", "Book a demo". Accent blue với shadow. Gộp từ size 15px.',
      css: {
        background: 'var(--accent, #1E6FD9)',
        color: '#FFFFFF',
        border: 'none',
        padding: '14px 26px',
        borderRadius: '10px',
        fontSize: '16px',
        fontWeight: '600',
        boxShadow: '0 2px 8px rgba(30, 111, 217, 0.3)',
      },
      hover: {
        background: 'var(--accent-hover, #1558B0)',
        transform: 'translateY(-1px)',
        boxShadow: '0 4px 16px rgba(30, 111, 217, 0.35)',
      },
      sampleText: 'Start free trial',
      icon: '→',
    },
    {
      name: 'btn-secondary-dark',
      label: 'Secondary (Dark bg)',
      description: 'Secondary trên nền tối hero — "Watch demo", "Learn more". Gộp từ size 15px.',
      css: {
        background: 'rgba(255, 255, 255, 0.1)',
        color: '#E2E8F0',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        padding: '14px 26px',
        borderRadius: '10px',
        fontSize: '16px',
        fontWeight: '600',
      },
      hover: {
        background: 'rgba(255, 255, 255, 0.18)',
        borderColor: 'rgba(255, 255, 255, 0.3)',
        transform: 'translateY(-1px)',
      },
      sampleText: 'Watch demo',
      darkBg: true,
    },
    {
      name: 'btn-secondary-light',
      label: 'Secondary (Light bg)',
      description: 'Secondary trên nền sáng — "See all features", "Compare plans". Gộp từ size 15px.',
      css: {
        background: 'var(--bg-primary, #FFFFFF)',
        color: 'var(--text-primary, #111827)',
        border: '1px solid var(--border, #E5E7EB)',
        padding: '14px 26px',
        borderRadius: '10px',
        fontSize: '16px',
        fontWeight: '600',
      },
      hover: {
        borderColor: 'var(--border-strong, #D1D5DB)',
        transform: 'translateY(-1px)',
      },
      sampleText: 'See all features',
    },
    {
      name: 'btn-nav-cta',
      label: 'Nav CTA',
      description: 'Nút CTA trong navbar — compact hơn, font 14px.',
      css: {
        background: 'var(--accent, #1E6FD9)',
        color: '#FFFFFF',
        border: 'none',
        padding: '10px 18px',
        borderRadius: '8px',
        fontSize: '14px',
        fontWeight: '600',
      },
      hover: {
        background: 'var(--accent-hover, #1558B0)',
        transform: 'translateY(-1px)',
      },
      sampleText: 'Get started',
      icon: '→',
    },
    {
      name: 'btn-ghost',
      label: 'Ghost / Text',
      description: 'Ghost button — nav links, breadcrumbs, text-only actions. Không có background. Font 14px.',
      css: {
        background: 'none',
        color: 'var(--text-secondary, #6B7280)',
        border: 'none',
        padding: '8px 14px',
        borderRadius: '8px',
        fontSize: '14px',
        fontWeight: '500',
      },
      hover: {
        color: 'var(--text-primary, #111827)',
      },
      sampleText: 'Login',
    },
    {
      name: 'btn-destructive',
      label: 'Destructive',
      description: 'Nút hành động nguy hiểm — delete, remove, revoke. Gộp từ size 15px.',
      css: {
        background: 'var(--danger, #EF4444)',
        color: '#FFFFFF',
        border: 'none',
        padding: '14px 26px',
        borderRadius: '10px',
        fontSize: '16px',
        fontWeight: '600',
        boxShadow: '0 2px 8px rgba(239, 68, 68, 0.3)',
      },
      hover: {
        background: '#DC2626',
        transform: 'translateY(-1px)',
        boxShadow: '0 4px 16px rgba(239, 68, 68, 0.35)',
      },
      sampleText: 'Delete project',
    },
  ],

  inputs: [
    {
      name: 'input-default',
      label: 'Default',
      description: 'Text input chuẩn — login form, signup form, search fields. Font 14px.',
      css: {
        padding: '11px 14px',
        border: '1.5px solid var(--border, #E5E7EB)',
        borderRadius: '10px',
        fontSize: '14px',
        background: 'var(--bg-tertiary, #FAFAFA)',
        color: 'var(--text-primary, #111827)',
      },
      focus: {
        borderColor: 'var(--accent, #1E6FD9)',
        background: 'var(--bg-primary, #FFFFFF)',
        boxShadow: '0 0 0 3px var(--accent-light, #EFF6FF)',
      },
      placeholder: 'Enter your email',
    },
    {
      name: 'input-signup',
      label: 'Signup Form',
      description: 'Input cho signup — border nhẹ hơn, white background. Font 14px.',
      css: {
        padding: '10px 13px',
        border: '1px solid var(--border-strong, #CBD5E1)',
        borderRadius: '8px',
        fontSize: '14px',
        background: 'var(--bg-primary, #FFFFFF)',
        color: 'var(--text-primary, #111827)',
      },
      focus: {
        borderColor: 'var(--accent, #1E6FD9)',
        boxShadow: '0 0 0 3px var(--accent-light, #EFF6FF)',
      },
      placeholder: 'your-company',
    },
    {
      name: 'input-error',
      label: 'Error State',
      description: 'Input trong trạng thái lỗi — border đỏ, focus ring đỏ. Font 14px.',
      css: {
        padding: '11px 14px',
        border: '1.5px solid var(--danger, #EF4444)',
        borderRadius: '10px',
        fontSize: '14px',
        background: 'var(--danger-light, #FEF2F2)',
        color: 'var(--text-primary, #111827)',
      },
      focus: {
        borderColor: 'var(--danger, #DC2626)',
        boxShadow: '0 0 0 3px var(--danger-light, #FEE2E2)',
      },
      placeholder: 'Invalid email address',
      errorMsg: 'Email format is invalid',
    },
    {
      name: 'input-with-label',
      label: 'With Label',
      description: 'Input kèm label — form groups chuẩn với label tối thiểu 12px.',
      css: {
        padding: '11px 14px',
        border: '1.5px solid var(--border, #E5E7EB)',
        borderRadius: '10px',
        fontSize: '14px',
        background: 'var(--bg-tertiary, #FAFAFA)',
        color: 'var(--text-primary, #111827)',
      },
      focus: {
        borderColor: 'var(--accent, #1E6FD9)',
        background: 'var(--bg-primary, #FFFFFF)',
        boxShadow: '0 0 0 3px var(--accent-light, #EFF6FF)',
      },
      placeholder: 'john@company.com',
      labelText: 'Email address',
      labelCss: { fontSize: '12px', fontWeight: '600', color: 'var(--text-primary, #111827)', marginBottom: '6px' },
    },
    {
      name: 'input-domain',
      label: 'Domain Input',
      description: 'Input với suffix — workspace domain "your-company.xcorp.io". Font 14px.',
      css: {
        padding: '10px 13px',
        border: '1px solid var(--border-strong, #CBD5E1)',
        borderRadius: '8px',
        fontSize: '14px',
        background: 'var(--bg-primary, #FFFFFF)',
        color: 'var(--text-primary, #111827)',
      },
      focus: {
        borderColor: 'var(--accent, #1E6FD9)',
        boxShadow: '0 0 0 3px var(--accent-light, #EFF6FF)',
      },
      placeholder: 'your-company',
      suffix: '.xcorp.io',
    },
  ],
};

// Export for use in app.js
if (typeof window !== 'undefined') {
  window.XCORP_TOKENS = XCORP_TOKENS;
}

