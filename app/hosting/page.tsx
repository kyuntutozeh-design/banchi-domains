import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function HostingPage() {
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
        <h1>Web Hosting</h1>

        <p>
          Fast, secure and reliable web hosting for your business.
        </p>

        <h2 style={{ marginTop: "50px", color: "#0B5ED7" }}>
          🚀 Coming Soon
        </h2>
      </section>

      <Footer />
    </>
  );
}