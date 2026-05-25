/**
 * Central icon resolver — maps string icon names to react-icons components.
 * Only uses verified, safe imports.
 */

import {
    FaGithub, FaJava, FaHtml5, FaDatabase, FaPython, FaCode,
    FaTrophy, FaBolt, FaGlobe, FaMicrophone, FaDesktop,
    FaGraduationCap, FaRobot, FaLaptopCode, FaReact,
} from 'react-icons/fa';
import {
    SiCplusplus, SiJavascript, SiMysql,
} from 'react-icons/si';
import {
    MdDevices, MdDesignServices,
} from 'react-icons/md';
import {
    HiUser, HiCode, HiBriefcase, HiMail,
    HiStar, HiDocumentText, HiTemplate,
} from 'react-icons/hi';
import { TbApi } from 'react-icons/tb';

const iconMap = {
    // Languages
    SiCplusplus,
    FaJava,
    FaHtml5,
    SiJavascript,
    FaDatabase,
    FaPython,
    FaReact,
    // Web Tech
    MdDevices,
    MdDesignServices,
    FaCode,
    TbApi,
    // Tools
    FaGithub,
    SiMysql,
    FaLaptopCode,   // VS Code alternative
    FaRobot,        // OpenAI API
    // Projects
    FaGraduationCap,
    FaMicrophone,
    FaDesktop,
    // Achievements
    FaTrophy,
    FaBolt,
    FaGlobe,
    // Pages / Hero icons
    HiUser,
    HiCode,
    HiBriefcase,
    HiMail,
    HiStar,
    HiDocumentText,
    HiTemplate,
};

export const IconRenderer = ({ name, size = 28, color = 'currentColor', style = {} }) => {
    const Icon = iconMap[name];
    if (!Icon) return null;
    return <Icon size={size} color={color} style={style} />;
};

export default IconRenderer;
