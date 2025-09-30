import React, { useEffect, useState } from 'react';
import { createClaim, deleteClaim, fetchClaims, updateClaim, updateClaimStatus } from './api/client';
import { Claim, ClaimStatus, CreateClaimPayload } from './types';
import ClaimForm from './components/ClaimForm';
import ClaimList from './components/ClaimList';

const App: React.FC = () => {
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<ClaimStatus | 'ALL'>('ALL');
  const [editing, setEditing] = useState<Claim | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchClaims(filter === 'ALL' ? undefined : filter);
      setClaims(data);
    } catch (e: any) {
      setError(e.message || 'Failed to load claims');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [filter]);

  const handleCreate = async (payload: CreateClaimPayload) => {
    await createClaim(payload);
    await load();
  };

  const handleUpdate = async (id: number, payload: CreateClaimPayload) => {
    await updateClaim(id, payload);
    setEditing(null);
    await load();
  };

  const handleStatusChange = async (id: number, status: ClaimStatus) => {
    await updateClaimStatus(id, status);
    await load();
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Delete this claim?')) return;
    await deleteClaim(id);
    await load();
  };

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', margin: '1rem auto', maxWidth: 900 }}>
      <h1>Claims Management</h1>
      <section style={{ marginBottom: '1rem' }}>
        <label style={{ marginRight: 8 }}>Filter Status:</label>
        <select value={filter} onChange={e => setFilter(e.target.value as any)}>
          <option value="ALL">All</option>
          {Object.values(ClaimStatus).map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <button style={{ marginLeft: 8 }} onClick={load} disabled={loading}>Refresh</button>
      </section>

      {error && <div style={{ color: 'red', marginBottom: 12 }}>{error}</div>}

      <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <h2>{editing ? 'Edit Claim' : 'New Claim'}</h2>
          <ClaimForm
            initial={editing ? { title: editing.title, description: editing.description, amount: editing.amount } : undefined}
            onSubmit={editing ? (p) => handleUpdate(editing.id, p) : handleCreate}
            onCancel={editing ? () => setEditing(null) : undefined}
          />
        </div>
        <div style={{ flex: 2 }}>
          <h2>Claims ({claims.length})</h2>
          {loading ? <p>Loading...</p> : (
            <ClaimList
              claims={claims}
              onEdit={setEditing}
              onDelete={handleDelete}
              onStatusChange={handleStatusChange}
            />
          )}
        </div>
      </div>
      <footer style={{ marginTop: 40, fontSize: 12, opacity: 0.7 }}>
        API Base: {import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'} | Swagger UI: /swagger-ui.html
      </footer>
    </div>
  );
};

export default App;

