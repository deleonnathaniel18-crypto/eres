import { useState, type FormEvent } from 'react';
import { Pencil, Plus, Trash2, Unlock, X } from 'lucide-react';
import {
  getSessionToken,
  setSessionToken,
  useBulletins,
} from '../data/bulletinStore';
import type { Advisory } from '../data/schoolData';
import './BulletinPage.css';

type FilterCategory = 'All' | Advisory['category'];

const FILTER_OPTIONS: FilterCategory[] = [
  'All',
  'Enrollment',
  'DepEd Memo',
  'Weather / Suspension',
  'School Event',
];

const CATEGORIES: Advisory['category'][] = [
  'Enrollment',
  'DepEd Memo',
  'Weather / Suspension',
  'School Event',
];

function getTagClass(category: Advisory['category']) {
  switch (category) {
    case 'DepEd Memo':
      return 'tag tag--memo';
    case 'Weather / Suspension':
      return 'tag tag--weather';
    case 'School Event':
      return 'tag tag--event';
    case 'Enrollment':
    default:
      return 'tag tag--memo';
  }
}

interface FormState {
  title: string;
  category: Advisory['category'];
  date: string;
  referenceNo: string;
  summary: string;
  isPlaceholder: boolean;
}

const EMPTY_FORM: FormState = {
  title: '',
  category: 'DepEd Memo',
  date: '',
  referenceNo: '',
  summary: '',
  isPlaceholder: false,
};

export function BulletinPage() {
  const {
    bulletins,
    syncMode,
    verifyAdminToken,
    addBulletin,
    updateBulletin,
    deleteBulletin,
  } = useBulletins();
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Token auth state (cleared automatically when browser tab/session closes)
  const [isAuthorized, setIsAuthorized] = useState<boolean>(() => Boolean(getSessionToken()));
  const [showTokenPrompt, setShowTokenPrompt] = useState(false);
  const [tokenInput, setTokenInput] = useState('');
  const [tokenError, setTokenError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [pendingAction, setPendingAction] = useState<'add' | { type: 'edit'; item: Advisory } | null>(
    null
  );

  // Add / Edit form state
  const [showFormModal, setShowFormModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formState, setFormState] = useState<FormState>(EMPTY_FORM);
  const [formError, setFormError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const filteredBulletins = bulletins.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.referenceNo.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  const openAddForm = () => {
    setEditingId(null);
    setFormState({
      ...EMPTY_FORM,
      date: new Date().toLocaleDateString('en-PH', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    });
    setFormError('');
    setShowFormModal(true);
  };

  const openEditForm = (item: Advisory) => {
    setEditingId(item.id);
    setFormState({
      title: item.title,
      category: item.category,
      date: item.date,
      referenceNo: item.referenceNo,
      summary: item.summary,
      isPlaceholder: Boolean(item.isPlaceholder),
    });
    setFormError('');
    setShowFormModal(true);
  };

  const handleAddClick = () => {
    if (isAuthorized) {
      openAddForm();
    } else {
      setPendingAction('add');
      setTokenInput('');
      setTokenError('');
      setShowTokenPrompt(true);
    }
  };

  const handleEditClick = (item: Advisory) => {
    if (isAuthorized) {
      openEditForm(item);
    } else {
      setPendingAction({ type: 'edit', item });
      setTokenInput('');
      setTokenError('');
      setShowTokenPrompt(true);
    }
  };

  const handleDeleteClick = async (item: Advisory) => {
    if (!isAuthorized) {
      setPendingAction(null);
      setTokenInput('');
      setTokenError('');
      setShowTokenPrompt(true);
      return;
    }
    if (!window.confirm(`Delete bulletin "${item.title}"?`)) {
      return;
    }
    try {
      await deleteBulletin(item.id);
    } catch (err) {
      window.alert(err instanceof Error ? err.message : 'Failed to delete bulletin.');
    }
  };

  const handleTokenSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsVerifying(true);
    setTokenError('');
    try {
      const result = await verifyAdminToken(tokenInput);
      if (result.ok) {
        setIsAuthorized(true);
        setShowTokenPrompt(false);
        setTokenInput('');

        if (pendingAction === 'add') {
          openAddForm();
        } else if (pendingAction && pendingAction.type === 'edit') {
          openEditForm(pendingAction.item);
        }
        setPendingAction(null);
      } else {
        setTokenError(result.error || 'Invalid token code.');
      }
    } finally {
      setIsVerifying(false);
    }
  };

  const handleLockSession = () => {
    setIsAuthorized(false);
    setSessionToken('');
    setShowFormModal(false);
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formState.title.trim() || !formState.summary.trim() || !formState.date.trim()) {
      setFormError('Title, Date, and Summary are required.');
      return;
    }

    const payload: Omit<Advisory, 'id'> = {
      title: formState.title.trim(),
      category: formState.category,
      date: formState.date.trim(),
      referenceNo: formState.referenceNo.trim() || 'ERES-BULLETIN',
      summary: formState.summary.trim(),
      isPlaceholder: formState.isPlaceholder,
    };

    setIsSaving(true);
    setFormError('');
    try {
      if (editingId) {
        await updateBulletin(editingId, payload);
      } else {
        await addBulletin(payload);
      }
      setShowFormModal(false);
      setEditingId(null);
      setFormState(EMPTY_FORM);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Failed to save bulletin.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div>
      <section className="section section--surface">
        <div className="container">
          <div className="section__header section__header--row">
            <div>
              <div className="section__eyebrow">Official School Bulletins</div>
              <h1 className="section__title">All Bulletins &amp; Advisories</h1>
            </div>

            <div className="bulletin-toolbar">
              {isAuthorized && (
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={handleLockSession}
                  title="Lock bulletin editing"
                >
                  <Unlock size={16} strokeWidth={1.75} />
                  Admin Unlocked (Lock)
                </button>
              )}

              <button type="button" className="btn btn-primary" onClick={handleAddClick}>
                <Plus size={18} strokeWidth={2} />
                Add
              </button>
            </div>
          </div>

          <p className="bulletin-intro">
            Complete archive of school announcements, DepEd memoranda, enrollment schedules, and
            weather/suspension advisories. The latest 4 bulletins are displayed on the main portal.
          </p>

          {/* Filter & Search Controls */}
          <div className="bulletin-controls">
            <div className="filter-bar" role="group" aria-label="Filter bulletins by category">
              {FILTER_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`filter-btn ${selectedCategory === option ? 'filter-btn--active' : ''}`}
                  onClick={() => setSelectedCategory(option)}
                >
                  {option}
                </button>
              ))}
            </div>

            <input
              type="search"
              className="bulletin-search"
              placeholder="Search bulletins or reference no..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search bulletins"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="bulletin-count mono">
            Showing {filteredBulletins.length} of {bulletins.length} bulletin
            {bulletins.length === 1 ? '' : 's'} •{' '}
            {syncMode === 'd1'
              ? 'Synced with Cloudflare D1'
              : syncMode === 'loading'
                ? 'Syncing...'
                : 'Local preview storage (run on Cloudflare Pages for D1 sync)'}
          </div>

          {filteredBulletins.length === 0 ? (
            <div className="bulletin-empty">
              No bulletins match your current filter or search query.
            </div>
          ) : (
            <div className="advisory-grid">
              {filteredBulletins.map((item) => (
                <article key={item.id} className="advisory-card">
                  <div className="advisory-card__top">
                    <span className={getTagClass(item.category)}>{item.category}</span>
                    <span className="mono advisory-card__date">{item.date}</span>
                  </div>
                  <h2 className="advisory-card__title">{item.title}</h2>
                  <p className="advisory-card__summary">{item.summary}</p>
                  <div className="advisory-card__meta">
                    <span className="mono">{item.referenceNo}</span>
                    <div className="bulletin-card-actions">
                      {item.isPlaceholder && (
                        <span className="tag tag--placeholder">Template / Verify</span>
                      )}
                      {isAuthorized && (
                        <>
                          <button
                            type="button"
                            className="bulletin-action-btn"
                            onClick={() => handleEditClick(item)}
                            aria-label={`Edit ${item.title}`}
                          >
                            <Pencil size={14} strokeWidth={1.75} />
                            Edit
                          </button>
                          <button
                            type="button"
                            className="bulletin-action-btn bulletin-action-btn--danger"
                            onClick={() => void handleDeleteClick(item)}
                            aria-label={`Delete ${item.title}`}
                          >
                            <Trash2 size={14} strokeWidth={1.75} />
                            Delete
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Token Verification Modal */}
      {showTokenPrompt && (
        <div className="bulletin-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="token-modal-title">
          <div className="bulletin-modal">
            <div className="bulletin-modal__header">
              <h2 id="token-modal-title" className="bulletin-modal__title">
                Authorized Bulletin Access
              </h2>
              <button
                type="button"
                className="bulletin-modal__close"
                onClick={() => setShowTokenPrompt(false)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={(e) => void handleTokenSubmit(e)} className="bulletin-form">
              <p className="bulletin-form__hint">
                Enter the ERES bulletin token code to post, edit, or delete school bulletins.
              </p>
              <label className="bulletin-label">
                <span>Token Code</span>
                <input
                  type="password"
                  className="bulletin-input"
                  value={tokenInput}
                  onChange={(e) => setTokenInput(e.target.value)}
                  placeholder="Enter token code"
                  autoFocus
                />
              </label>
              {tokenError && <div className="bulletin-error">{tokenError}</div>}
              <div className="bulletin-form__actions">
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setShowTokenPrompt(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={isVerifying}>
                  {isVerifying ? 'Verifying...' : 'Verify Token'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add / Edit Bulletin Modal */}
      {showFormModal && (
        <div className="bulletin-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="form-modal-title">
          <div className="bulletin-modal bulletin-modal--wide">
            <div className="bulletin-modal__header">
              <h2 id="form-modal-title" className="bulletin-modal__title">
                {editingId ? 'Edit Bulletin' : 'Post New Bulletin'}
              </h2>
              <button
                type="button"
                className="bulletin-modal__close"
                onClick={() => setShowFormModal(false)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={(e) => void handleFormSubmit(e)} className="bulletin-form">
              <label className="bulletin-label">
                <span>Headline / Title *</span>
                <input
                  type="text"
                  className="bulletin-input"
                  value={formState.title}
                  onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                  placeholder="e.g., Brigada Eskwela Schedule for SY 2026–2027"
                  required
                />
              </label>

              <div className="bulletin-form__row">
                <label className="bulletin-label">
                  <span>Category *</span>
                  <select
                    className="bulletin-input"
                    value={formState.category}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        category: e.target.value as Advisory['category'],
                      })
                    }
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="bulletin-label">
                  <span>Date *</span>
                  <input
                    type="text"
                    className="bulletin-input"
                    value={formState.date}
                    onChange={(e) => setFormState({ ...formState, date: e.target.value })}
                    placeholder="e.g., Dec 21, 2026"
                    required
                  />
                </label>
              </div>

              <label className="bulletin-label">
                <span>Reference / Memo Number</span>
                <input
                  type="text"
                  className="bulletin-input"
                  value={formState.referenceNo}
                  onChange={(e) => setFormState({ ...formState, referenceNo: e.target.value })}
                  placeholder="e.g., ERES-ADV-2026-05"
                />
              </label>

              <label className="bulletin-label">
                <span>Bulletin Details / Summary *</span>
                <textarea
                  className="bulletin-input bulletin-textarea"
                  rows={4}
                  value={formState.summary}
                  onChange={(e) => setFormState({ ...formState, summary: e.target.value })}
                  placeholder="Write clear, direct details for parents, learners, and teachers."
                  required
                />
              </label>

              <label className="bulletin-checkbox">
                <input
                  type="checkbox"
                  checked={formState.isPlaceholder}
                  onChange={(e) =>
                    setFormState({ ...formState, isPlaceholder: e.target.checked })
                  }
                />
                <span>Mark as Template / Pending Verification</span>
              </label>

              {formError && <div className="bulletin-error">{formError}</div>}

              <div className="bulletin-form__actions">
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setShowFormModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={isSaving}>
                  {isSaving ? 'Saving...' : editingId ? 'Save Changes' : 'Publish Bulletin'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
