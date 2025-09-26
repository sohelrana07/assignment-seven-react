import { Suspense, useState } from "react";
import "./App.css";
import Banner from "./Components/Banner/Banner";
import Footer from "./Components/Footer/Footer";
import Issues_management from "./Components/IssuesManagement/Issues_management";
import Navbar from "./Components/Navbar/Navbar";
import LoadingSpinner from "./Components/LoadingSpinner/LoadingSpinner";
import { ToastContainer } from "react-toastify";

const fetchTicket = async () => {
  const res = await fetch("/Ticket.json");
  return res.json();
};

const ticketPromise = fetchTicket();
function App() {
  const [inProgress, setInProgress] = useState([]);
  console.log(inProgress);

  return (
    <>
      <Navbar></Navbar>

      <Banner inProgress={inProgress}></Banner>

      <Suspense fallback={<LoadingSpinner></LoadingSpinner>}>
        <Issues_management
          inProgress={inProgress}
          ticketPromise={ticketPromise}
          setInProgress={setInProgress}
        ></Issues_management>
      </Suspense>

      <Footer></Footer>

      <ToastContainer />
    </>
  );
}

export default App;
