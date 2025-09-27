import { Suspense, useEffect, useState } from "react";
import "./App.css";
import Banner from "./Components/Banner/Banner";
import Footer from "./Components/Footer/Footer";
import Issues_management from "./Components/IssuesManagement/Issues_management";
import Navbar from "./Components/Navbar/Navbar";
import LoadingSpinner from "./Components/LoadingSpinner/LoadingSpinner";
import { ToastContainer } from "react-toastify";

// const fetchTicket = async () => {
//   const res = await fetch("/Ticket.json");
//   return res.json();
// };

// const ticketPromise = fetchTicket();
function App() {
  const [inProgress, setInProgress] = useState([]);
  const [resolved, setResolved] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);
  console.log(tickets);

  useEffect(() => {
    setLoading(true);
    fetch("/Ticket.json")
      .then((res) => res.json())
      .then((data) => {
        setTickets(data);
        setLoading(false);
      });
  }, []);

  const handleRemoveStatus = (id) => {
    const currentData = inProgress.find((card) => card.id === id);
    setResolved([...resolved, currentData]);

    const filterData = inProgress.filter((card) => card.id !== id);
    setInProgress(filterData);

    const filterTickets = tickets.filter((card) => card.id !== id);
    setTickets(filterTickets);
  };

  return (
    <>
      <Navbar></Navbar>

      <Banner inProgress={inProgress} resolved={resolved}></Banner>

      {/* <Suspense fallback={<LoadingSpinner></LoadingSpinner>}> */}

      {loading ? (
        <LoadingSpinner></LoadingSpinner>
      ) : (
        <Issues_management
          tickets={tickets}
          inProgress={inProgress}
          // ticketPromise={ticketPromise}
          setInProgress={setInProgress}
          handleRemoveStatus={handleRemoveStatus}
          resolved={resolved}
        ></Issues_management>
      )}
      {/* </Suspense> */}

      <Footer></Footer>

      <ToastContainer />
    </>
  );
}

export default App;
