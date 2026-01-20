import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import ContactContextProvider from "../components/ContactContext";
import AddContact from "../pages/add-contact/AddContact";
import ShowContactDetails from "../components/contact-details/ShowContactDetails";
import UpdatedInformationModal from "../components/update-information/UpdatedInformationModal";

const Router = () => {
  return (
    <ContactContextProvider>
      <Routes>
        <Route path="/" element={<Home></Home>}></Route>
        <Route
          path="/home/addcontact"
          element={<AddContact></AddContact>}
        ></Route>
      </Routes>
    </ContactContextProvider>
  );
};

export default Router;
