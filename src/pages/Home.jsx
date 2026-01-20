import React from "react";
import Navbar from "../components/Navbar/Navbar";
import CardHeader from "../components/CardHeader/CardHeader";
import FilterBar from "../components/FilterBar.jsx/FilterBar";
import ContactList from "../components/ContactList/ContactList";

const Home = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      <main className="py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white rounded-lg shadow">
            <CardHeader />
            <FilterBar />
            <ContactList></ContactList>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
