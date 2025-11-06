function CheckList({ label, className = "" }) {
    return (
        <div className={`flex justify-between mx-2 ${className}`}>
            <p className="text-lg">{label}</p>
            <input
                type="checkbox"
                id="default-checkbox"
                value=""
                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm"
            />
        </div>
    );
}

export default CheckList;
