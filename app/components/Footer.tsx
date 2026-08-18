export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-text">
          Let's work together
        </div>

        <div className="footer-links">
          <a
            href="https://github.com/anagha0582"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            <span className="footer-icon">→</span>
            GITHUB
          </a>

          <a
            href="mailto:anagha123sm@gmail.com"
            className="footer-link"
          >
            <span className="footer-icon">✉</span>
            EMAIL
          </a>

          <a
            href="https://www.linkedin.com/in/anagha-s-menon-2b7b78280"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            <span className="footer-icon">in</span>
            LINKEDIN
          </a>

          <a
            href="https://drive.google.com/file/d/1lMknOfT2wzqNthaHb8YDlGIudB9YAjnZ/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            <span className="footer-icon">▱</span>
            RESUME
          </a>
        </div>
      </div>
    </footer>
  );
}