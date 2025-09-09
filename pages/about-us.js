import Head from 'next/head'
import Navbar from '@/components/Navbar'
import { Footer } from '@/components/Footer'

const About = () => {
  return (
    <>
        <Head>
            <title>About Us — Better (Clone)</title>
        </Head>

        <Navbar />

        <main className="container">
            <section className="container">
                <h1>About Better</h1>
                <p>We started with the idea that mortgages could be simple, transparent and customer-first.</p>
            </section>

            <section className="grid">
                <div className="team-card">
                    <h3>Our Mission</h3>
                    <p>Make home finance easy and accessible for everyone.</p>
                </div>
                <div className="team-card">
                    <h3>Our Values</h3> 
                    <p>Transparency, speed, and customer focus.</p>
                </div>
                <div className="team-card">
                    <h3>Our Team</h3>
                    <p>Experts and innovators building a better way to mortgage.</p>
                </div>
            </section>

            <Footer />
        </main>
    </>
  )
}

export default About