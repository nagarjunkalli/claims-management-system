import React from 'react';
import { Claim, ClaimStatus } from '../types';

interface Props {
  claims: Claim[];
  onEdit: (c: Claim) => void;
  onDelete: (id: number) => void;
  onStatusChange: (id: number, status: ClaimStatus) => void;
}

const statusOptions = Object.values(ClaimStatus);

const ClaimList: React.FC<Props> = ({ claims, onEdit, onDelete, onStatusChange }) => {
  if (!claims.length) return <p>No claims yet.</p>;

  return (
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th style={th}>ID</th>
            <th style={th}>Title</th>
            <th style={th}>Amount</th>
            <th style={th}>Status</th>
            <th style={th}>Created</th>
            <th style={th}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {claims.map(c => (
          <tr key={c.id} style={tr}>
            <td style={td}>{c.id}</td>
            <td style={td}>{c.title}</td>
            <td style={td}>${c.amount.toFixed(2)}</td>
            <td style={td}>
              <select value={c.status} onChange={e => onStatusChange(c.id, e.target.value as ClaimStatus)}>
                {statusOptions.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </td>
            <td style={td}>{new Date(c.createdAt).toLocaleString()}</td>
            <td style={td}>
              <button onClick={() => onEdit(c)} style={{ marginRight: 4 }}>Edit</button>
              <button onClick={() => onDelete(c.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

const th: React.CSSProperties = { textAlign: 'left', borderBottom: '1px solid #ccc', padding: '4px 6px' };
const td: React.CSSProperties = { borderBottom: '1px solid #eee', padding: '4px 6px', verticalAlign: 'top' };
const tr: React.CSSProperties = {};

export default ClaimList;

