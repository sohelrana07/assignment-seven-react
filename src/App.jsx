import { Suspense } from "react";
import "./App.css";
import Banner from "./Components/Banner/Banner";
import Footer from "./Components/Footer/Footer";
import Issues_management from "./Components/IssuesManagement/Issues_management";
import Navbar from "./Components/Navbar/Navbar";
import LoadingSpinner from "./Components/LoadingSpinner/LoadingSpinner";

const fetchTicket = async () => {
  const res = await fetch("/Ticket.json");
  return res.json();
};

function App() {
  const ticketPromise = fetchTicket();

  return (
    <>
      <Navbar></Navbar>

      <Banner></Banner>

      <Suspense fallback={<LoadingSpinner></LoadingSpinner>}>
        <Issues_management ticketPromise={ticketPromise}></Issues_management>
      </Suspense>

      <Footer></Footer>
    </>
  );
}

export default App;
