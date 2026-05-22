import KeyboardKey from './KeyboardKey.jsx';
import StarButton from './StarButton.jsx';

export default function ShortcutTable({ items, group }) {
  if (!items.length) {
    return <p style={{ color: 'var(--text-muted)' }}>No shortcuts match your search.</p>;
  }
  return (
    <table className="shortcut-table">
      <thead>
        <tr>
          <th style={{ width: '2.5rem' }}></th>
          <th>Shortcut</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {items.map((s, i) => {
          const comboKey = Array.isArray(s.combo) ? s.combo.join('+') : String(s.combo || '');
          const id = `sc-${comboKey}-${s.action}`;
          return (
            <tr key={i}>
              <td>
                <StarButton
                  size="sm"
                  bookmark={{
                    id,
                    type: 'shortcut',
                    label: s.action,
                    meta: { combo: s.combo, group: group || s.group || '' },
                  }}
                />
              </td>
              <td className="keys"><KeyboardKey combo={s.combo} /></td>
              <td className="action">{s.action}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
