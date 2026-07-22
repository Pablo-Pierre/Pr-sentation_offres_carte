// ============================================
// INFO MODAL - Fenêtre d'information glassmorphism
// ============================================

function InfoModal({ data, onClose }) {
  if (!data) return null;

  const color = data.color || '#3b82f6';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{
        borderTop: `2px solid ${color}`,
      }}>
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>

        {/* En-tête */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          marginBottom: '1.5rem',
        }}>
          <div style={{
            fontSize: '2.5rem',
            width: 60,
            height: 60,
            borderRadius: 16,
            background: `rgba(${parseInt(color.slice(1,3), 16)}, ${parseInt(color.slice(3,5), 16)}, ${parseInt(color.slice(5,7), 16)}, 0.15)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            {data.icon || '📌'}
          </div>
          <div>
            <div className="modal-title" style={{ color }}>
              {data.title}
            </div>
            <div className="modal-subtitle">
              {data.subtitle}
            </div>
          </div>
        </div>

        {/* Description */}
        {data.description && (
          <p style={{
            fontWeight: 300,
            lineHeight: 1.7,
            color: 'rgba(255,255,255,0.7)',
            marginBottom: '1.5rem',
            fontSize: '0.95rem',
          }}>
            {data.description}
          </p>
        )}

        {/* Features si présentes */}
        {data.features && data.features.length > 0 && (
          <>
            <div style={{
              fontSize: '0.75rem',
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              color: 'rgba(255,255,255,0.3)',
              marginBottom: '0.75rem',
            }}>
              Fonctionnalités
            </div>
            <ul className="modal-list">
              {data.features.map((feature, i) => (
                <li key={i} style={{ padding: '0.6rem 0' }}>
                  {feature}
                </li>
              ))}
            </ul>
          </>
        )}

        {/* Détails supplémentaires */}
        {data.details && data.details.length > 0 && (
          <>
            <div style={{
              fontSize: '0.75rem',
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              color: 'rgba(255,255,255,0.3)',
              marginBottom: '0.75rem',
              marginTop: '1rem',
            }}>
              Détails
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {data.details.map((detail, i) => (
                <div key={i} style={{
                  padding: '0.75rem 1rem',
                  background: 'rgba(255,255,255,0.03)',
                  borderRadius: 12,
                  fontSize: '0.85rem',
                  fontWeight: 300,
                  color: 'rgba(255,255,255,0.6)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                }}>
                  <div style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: color,
                    flexShrink: 0,
                  }} />
                  {detail}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}