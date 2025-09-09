import Head from "next/head";
import Navbar from "../components/Navbar";
import {Footer} from "../components/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Head>
        <title>Better Clone</title>
      </Head>

      <Navbar />

      <main>
        <section className="hero">
          <div className="container">
            <h1>Home ownership made better</h1>
            <p className="lead">Simple mortgage experience. Fast decisions. Human support.</p>
            <div className="cta-row">
              <Link className="btn primary" href="/start">Start - Get a Quote</Link>
              <Link className="btn ghost" href="/mortgage-calculator">Use Calculator</Link>
            </div>
          </div>
        </section>
        
        <section className="container features">
          <div className="feature-card">
              <h3>Fast decisions</h3>
              <p>Quick mortgage approvals with less paperwork.</p>
            </div>
            <div className="feature-card">
              <h3>Low rates</h3>
              <p>Transparent and competitive rates.</p>
            </div>
            <div className="feature-card">
              <h3>Human support</h3>
              <p>Talk to experts when you need them.</p>
            </div>
        </section>
      </main>

      <Footer />
    </>
  );
}