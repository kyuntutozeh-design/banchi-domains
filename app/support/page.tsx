import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function SupportPage() {
  return (
    <>
      <Navbar />

      <section
        style={{
          padding: "120px 20px",
          textAlign: "center",
          minHeight: "70vh",
        }}
      >
        <h1>Customer Support</h1>

        <p>
          We are available 24/7 to help you.
        </p>

        <h2 style={{ marginTop: "50px", color: "#0B5ED7" }}>
          💬 Coming Soon
        </h2>
      </section>

      <Footer />
    </>
  );
}