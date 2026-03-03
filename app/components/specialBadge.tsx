export default function SpecialBadge(props: any) {

    return (
        <div className="relative w-fit h-fit border border-dashed border-[var(--gray-400)] hover:bg-[var(--gray-50)] transition ease-out">
            <Corners/>
            <p className="py-1 px-3 text-xs mono-text">{props.text}</p>
        </div>
    )
}

const Corners = () => {

    return (
        <div className="absolute w-full h-full">
            {/* Top Left Corner */}
            <div className="absolute
            -left-px -top-px
            w-1.5 h-1.5
            border-l border-l-[var(--gray-700)] border-t border-t-[var(--gray-700)]
            z-3"></div>

            {/* Top Right Corner */}
            <div className="absolute
            -right-px -top-px
            w-1.5 h-1.5
            border-r border-r-[var(--gray-700)] border-t border-t-[var(--gray-700)]
            z-3"></div>

            {/* Bottom Left Corner */}
            <div className="absolute
            -left-px -bottom-px
            w-1.5 h-1.5
            border-l border-l-[var(--gray-700)] border-b border-b-[var(--gray-700)]
            z-3"></div>

            {/* Bottom Right Corner */}
            <div className="absolute
            -right-px -bottom-px
            w-1.5 h-1.5
            border-r border-r-[var(--gray-700)] border-b border-b-[var(--gray-700)]
            z-3"></div>
        </div>
    )
};