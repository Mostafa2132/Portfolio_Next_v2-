export function Footer() {
  return (
    <footer className="site-footer">
      <div className="studio-wrap site-footer-inner">
        <p>© {new Date().getFullYear()} Mostafa Mohamed Ebrahem</p>
        <div className="footer-links">
          <a href="https://github.com/Mostafa2132" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/mostafa-m-ebrahem-81120a288/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="mailto:12m0stafa7@gmail.com">Email</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
