interface Props {
    children: React.ReactNode;
    onClick?: () => void;
    type?: "button" | "submit";
    disabled?: boolean;
    loading?: boolean;
}

export const Button = ({
    children,
    onClick,
    type = "button",
    disabled,
    loading = false
}: Props) => {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled || loading}
            className="w-full px-4 py-2 text-white rounded-md transition disabled:opacity-50 bg-[#fe0000] hover:bg-[#cc0000]"
        >
            {loading ? "Cargando..." : children}
        </button>
    );
};