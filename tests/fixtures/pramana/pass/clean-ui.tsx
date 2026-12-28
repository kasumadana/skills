import React from 'react';

export function ActionDialog({ onConfirm, onCancel }: { onConfirm: () => void; onCancel: () => void }) {
  return (
    <div role="dialog" aria-labelledby="dialog-title">
      <h2 id="dialog-title">Confirm Deletion</h2>
      <p>Are you sure you want to permanently delete this record?</p>
      <div>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
        <button type="button" onClick={onConfirm}>
          Confirm
        </button>
      </div>
    </div>
  );
}
