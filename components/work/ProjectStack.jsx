const ProjectStack = ({ technologies, compact = false }) => {
    return (
        <ul className={`flex flex-wrap ${compact ? "gap-1.5" : "gap-2"}`}>
            {technologies.map((technology) => {
                return (
                    <li
                        key={technology}
                        className={`rounded-full border border-[#2DAECC]/30 bg-[#2DAECC]/10 font-medium text-[#8DE6F4] shadow-[0_0_18px_rgba(45,174,204,0.08)] transition-colors duration-300 hover:border-[#F5D45D]/45 hover:bg-[#F5D45D]/10 hover:text-[#F5D45D] ${
                            compact ? "px-2.5 py-1 text-xs" : "px-4 py-2 text-sm"
                        }`}
                    >
                        {technology}
                    </li>
                )
            })}
        </ul>
    )
}

export default ProjectStack;
