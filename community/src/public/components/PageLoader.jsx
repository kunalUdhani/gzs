/**
 * PageLoader
 * ──────────
 * GzoneSphere-branded full-page loading state.
 * Used as the Suspense fallback for lazy-loaded routes.
 */

/**
 * Static Definitions — Exert exactly zero React object-allocation overhead during Suspense mounts!
 */
const BG_STYLES = {
    background: 'linear-gradient(135deg, #050505 0%, #0A0A0A 50%, #121212 100%)',
};

const OUTER_RING_STYLES = {
    borderTopColor: '#D4F234',
    borderRightColor: 'rgba(212, 242, 52, 0.3)',
    animation: 'gzs-spin 1s cubic-bezier(0.4, 0, 0.2, 1) infinite',
};

const INNER_RING_STYLES = {
    borderBottomColor: '#D4F234',
    borderLeftColor: 'rgba(212, 242, 52, 0.15)',
    animation: 'gzs-spin 0.7s cubic-bezier(0.4, 0, 0.2, 1) infinite reverse',
};

const CENTER_DOT_STYLES = {
    backgroundColor: '#D4F234',
    animation: 'gzs-pulse 1.5s ease-in-out infinite',
    boxShadow: '0 0 20px rgba(212, 242, 52, 0.4)',
};

const BRAND_TEXT_STYLES = {
    fontFamily: 'var(--font-heading, Impact, "Arial Narrow", sans-serif)'
};

// Extracted static keyframes
const INLINE_KEYFRAMES = `
    @keyframes gzs-spin {
        to { transform: rotate(360deg); }
    }
    @keyframes gzs-pulse {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.5; transform: scale(0.85); }
    }
`;

export default function PageLoader() {
    return (
        <div
            id="page-loader"
            className="fixed inset-0 z-[9999]"
            style={BG_STYLES}
        >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 text-center">
                {/* Animated logo mark: Explicitly blocked with mx-auto and heavy margin-bottom */}
                <div className="relative mx-auto" style={{ width: '80px', height: '80px', marginBottom: '40px' }}>
                    <div
                        className="absolute top-0 left-0 w-full h-full rounded-full border-2 border-transparent"
                        style={OUTER_RING_STYLES}
                    />
                    <div
                        className="absolute rounded-full border-2 border-transparent"
                        style={{
                            ...INNER_RING_STYLES,
                            width: '56px', height: '56px',
                            top: '12px', left: '12px'
                        }}
                    />
                    <div
                        className="absolute rounded-full"
                        style={{
                            ...CENTER_DOT_STYLES,
                            width: '12px', height: '12px',
                            top: '34px', left: '34px'
                        }}
                    />
                </div>

                {/* Brand text */}
                <div>
                    <p
                        className="text-lg font-black uppercase tracking-[0.3em] text-white/90"
                        style={BRAND_TEXT_STYLES}
                    >
                        GzoneSphere
                    </p>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/40 mt-1">
                        Loading experience...
                    </p>
                </div>
            </div>

            {/* Inline keyframes */}
            <style>{INLINE_KEYFRAMES}</style>
        </div>
    );
}
