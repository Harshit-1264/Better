import Head from 'next/head'
import Navbar from '../components/Navbar'
import {Footer} from '../components/Footer'
import Link from 'next/link';

const Start = () => {
  return (
    <>
      <Head>
        <title>Start — Better (Clone)</title>
      </Head>

      <Navbar />

      <main className="container start-page">
        <section className="card">
            <h1>Start your mortgage</h1>
            <p>Answer a few questions and get a customized quote.</p>
            <div className="cta-row">
                <Link href="/mortgage-calculator" className="btn primary">Calculate first</Link>
                <a className="btn ghost" href="#">Begin application</a>
            </div>
        </section>
      </main>

     <Footer /> 
    </>
  );
};

export default Start;
