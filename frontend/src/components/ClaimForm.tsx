import React, { useState } from 'react';
import { CreateClaimPayload } from '../types';

interface Props {
  initial?: CreateClaimPayload;
  onSubmit: (payload: CreateClaimPayload) => Promise<void> | void;
  onCancel?: () => void;
}

const empty: CreateClaimPayload = { title: '', description: '', amount: 0 };

const ClaimForm: React.FC<Props> = ({ initial, onSubmit, onCancel }) => {
  const [form, setForm] = useState<CreateClaimPayload>(initial || empty);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const change = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: name === 'amount' ? Number(value) : value }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true); setError(null);
    try {
      if (!form.title.trim() || !form.description.trim() || form.amount <= 0) {
        setError('All fields required. Amount must be > 0.');
        return;
      }
      await onSubmit({ ...form });
      if (!initial) setForm(empty);
    } catch (err: any) {
      setError(err.message || 'Failed');
    } finally { setSubmitting(false); }
  };

  return (
    <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <input name="title" placeholder="Title" value={form.title} onChange={change} />
      <textarea name="description" placeholder="Description" value={form.description} onChange={change} rows={4} />
      <input name="amount" type="number" step="0.01" placeholder="Amount" value={form.amount} onChange={change} />
      <div style={{ display: 'flex', gap: 8 }}>
        <button type="submit" disabled={submitting}>{initial ? 'Update' : 'Create'}</button>
        {onCancel && <button type="button" onClick={onCancel} disabled={submitting}>Cancel</button>}
      </div>
    </form>
  );
};

export default ClaimForm;

