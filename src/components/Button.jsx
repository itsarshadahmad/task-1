export default function Button({ children, className, ...props }) {
    return (
        <button
            className={`
          w-full py-3 px-6
          bg-yellow-400
          text-black text-lg
          rounded-xl shadow-xl
          hover:bg-yellow-500
          transition duration-150
          focus:outline-none cursor-pointer
          ${className}
        `}
            {...props}
        >
            {children}
        </button>
    );
}
