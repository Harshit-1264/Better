import Head from "next/head";
import Navbar from "../components/Navbar";
import { Footer } from "@/components/Footer";
import CalculatorForm from "@/components/CalculatorForm";

const mortgageCalculator = () => {
  return (
    <>
      <Head>
        <title>Mortgage Calculator — Better (Clone)</title>
      </Head>

      <Navbar /> 

      <main className="container">
        <h1>Mortgage Calculator</h1>
        <p>Estimate your monthly mortgage payment</p>
        <CalculatorForm />
      </main>

      <Footer />
    </>
  );
};

export default mortgageCalculator;
