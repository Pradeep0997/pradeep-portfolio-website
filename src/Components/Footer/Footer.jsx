import React from 'react';
import { ArrowUp, Code2, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../../data/portfolio.js';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
        </p>

        <div className="footer-links">
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-icon-link"
            aria-label="LinkedIn"
          >
            <Linkedin size={17} />
          </a>
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-icon-link"
            aria-label="GitHub"
          >
            <Github size={17} />
          </a>
          <a
            href={PROFILE.socials.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-icon-link"
            aria-label="LeetCode"
          >
            <Code2 size={17} />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="footer-icon-link"
            aria-label="Email"
          >
            <Mail size={17} />
          </a>
          <a href="#home" className="footer-top-link">
            <ArrowUp size={15} aria-hidden="true" />
            <span>Back to top</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
