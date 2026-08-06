import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function EmailPage() {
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
        <h1>Business Email</h1>

        <p>
          Create professional email addresses for your company.
        </p>

        <h2 style={{ marginTop: "50px", color: "#0B5ED7" }}>
          📧 Coming Soon
        </h2>
      </section>

      <Footer />
    </>
  );
}