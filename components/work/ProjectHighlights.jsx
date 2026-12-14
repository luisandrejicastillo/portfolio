const ProjectHighlights = ({ highlights }) => {
    return (
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
            {highlights.map((highlight) => {
                return (
                    <li key={highlight} className="flex items-center gap-3 text-sm text-white/75">
                        <span className="w-[10px] h-[8px] rounded-full bg-[#F5D45D] shadow-[0_0_12px_rgba(245,212,93,0.35)]"></span>
                        <span>{highlight}</span>
                    </li>
                )
            })}
        </ul>
    )
}

export default ProjectHighlights;
