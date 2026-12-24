import './App.css'


function App() {
  return (
    <main className="construction-page">
      <section className="construction-content">
        <div className="bank-details">
          <h1>SRI KAMALAMBIKA</h1>
          <h2>COOPERATIVE URBAN BANK LIMITED</h2>
          <p className="bank-number">NO. 378</p>
          <p className="bank-location">
            TIRUVARUR, TAMIL NADU
          </p>
        </div>

        <div className="divider"></div>

        <div className="status-section">
          <h3>WEBSITE UNDER CONSTRUCTION</h3>
          <p>
            We are working on our new website.
            <br />
            Please visit us again soon.
          </p>
        </div>

        <footer>
          <p>© {new Date().getFullYear()} Sri Kamalambika Cooperative Urban Bank Limited.</p>
          <p>All Rights Reserved.</p>
        </footer>
      </section>
    </main>
  );
}

export default App;


