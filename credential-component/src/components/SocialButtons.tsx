import React from "react";
import { FaGoogle, FaFacebookF, FaGithub, FaLinkedinIn } from "react-icons/fa";

const SocialButtons: React.FC = () => {
  const socials = [
    { icon: <FaGoogle />, name: "Google" },
    { icon: <FaFacebookF />, name: "Facebook" },
    { icon: <FaGithub />, name: "GitHub" },
    { icon: <FaLinkedinIn />, name: "LinkedIn" },
  ];

  return (
    <div className="d-flex justify-content-center gap-2">
      {socials.map((s, i) => (
        <button key={i} className="btn btn-outline-secondary rounded-circle social-btn" aria-label={s.name}>
          {s.icon}
        </button>
      ))}
    </div>
  );
};

export default SocialButtons;
