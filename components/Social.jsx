
import Link from "next/link";
import {FaGithub, FaLinkedinIn, FaYoutube} from "react-icons/fa";
import { SiX } from "react-icons/si";

const socials = [
    { icon: <FaGithub />, path: "https://github.com/luisandrejicastillo" },
    { icon: <FaLinkedinIn />, path: "https://www.linkedin.com/in/luis-andre-j-313464196/" },
    { icon: <FaYoutube />, path: "" },
    { icon: <SiX />, path: "https://x.com/Andrejicastillo" },
]

const Social = ({containerStyles, iconStyles}) => {
    return (
        <div className={containerStyles}>
            {socials.map((social, index) => (
                <Link href={social.path} key={index} className={iconStyles}>
                    {social.icon}
                </Link>
            ))}
        </div>
    )
}

export default Social;