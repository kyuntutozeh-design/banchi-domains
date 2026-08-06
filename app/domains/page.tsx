import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import DomainSearch from "../components/DomainSearch";

export default function DomainsPage() {
  return (
    <>
      <Navbar />

      <section className="domain-page">

        <div className="domain-container">

          <h1>Find Your Perfect Domain Name</h1>

          <p>
            Search from hundreds of domain extensions and secure
            your online identity today.
          </p>

          <DomainSearch />

        </div>

      </section>

      <section className="domain-price-table">

        <h2>Popular Domain Extensions</h2>

        <table>

          <thead>

            <tr>
              <th>Extension</th>
              <th>Register</th>
              <th>Renew</th>
              <th>Transfer</th>
            </tr>

          </thead>

          <tbody>

            <tr>
              <td>.com</td>
              <td>₦12,500</td>
              <td>₦13,000</td>
              <td>₦11,500</td>
            </tr>

            <tr>
              <td>.ng</td>
              <td>₦7,500</td>
              <td>₦8,000</td>
              <td>₦7,000</td>
            </tr>

            <tr>
              <td>.org</td>
              <td>₦11,500</td>
              <td>₦12,000</td>
              <td>₦11,000</td>
            </tr>

            <tr>
              <td>.net</td>
              <td>₦13,000</td>
              <td>₦13,500</td>
              <td>₦12,500</td>
            </tr>

          </tbody>

        </table>

      </section>

      <Footer />

    </>
  );
}