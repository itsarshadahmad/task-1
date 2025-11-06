export default function Card({ title, subtitle, children, className = "" }) {
    return (
        <div className={`bg-white shadow-sm rounded-lg p-4 ${className}`}>
            {(title || subtitle) && (
                <div className="mb-3">
                    {title && (
                        <div className="text-base font-semibold">{title}</div>
                    )}
                    {subtitle && (
                        <div className="text-sm text-gray-500">{subtitle}</div>
                    )}
                </div>
            )}
            <div>{children}</div>
        </div>
    );
}
