import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { PROFILE } from "@/lib/content";

const SOCIALS = [
  { label: "GitHub", href: PROFILE.githubUrl, icon: FaGithub },
  { label: "LinkedIn", href: PROFILE.linkedinUrl, icon: FaLinkedinIn },
  { label: "LeetCode", href: PROFILE.leetcodeUrl, icon: SiLeetcode },
];

export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {SOCIALS.map((social) => (
        <li key={social.label}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            title={social.label}
            className="flex h-11 w-11 items-center justify-center border border-border text-muted transition-colors duration-300 hover:border-accent hover:bg-accent/10 hover:text-accent-bright"
          >
            <social.icon className="h-[18px] w-[18px]" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
