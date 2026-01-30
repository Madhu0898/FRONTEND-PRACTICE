// import logo from "./logo.svg";
import "./App.css";
import React from "react";
import AboutUs from "./components/aboutus/AboutUs";
import { Member } from "./components/members/Members";

function App() {
  const people = [
    { name: "Naga Lakshmi", city: "Chennai" },
    { name: "Kota Srikanth Reddy", city: "Chennai" },
    { name: "Manikanth Kolusu", city: "Texas" },
    { name: "Someswararao M", city: "Anakapalle" },
    { name: "Jaya Surya", city: "Ananthapur" },
    { name: "Sripathi", city: "Tadikonda, guntur" },
    { name: "gajula Venkateshwaramma", city: "Bengaluru" },
    { name: "Sinivasa batta", city: "Toronto" },
    { name: "Vamshi Kunche", city: "Visakhapatnam" },
    { name: "Praveen Achari", city: "kurnool" },
    { name: "Mallikarjun", city: "Telangana" },
    { name: "Maruthi Rao", city: "Hyderabad" },
    { name: "Shiva Kumar", city: "Bengaluru" },
    { name: "Sathya Sai", city: "Kakinada" },
    { name: "Ramesh Babu", city: "Palakollu" },
    { name: "K. Surya", city: "Tirupathi" },
    { name: "Sri sathya sai", city: "Yedhitha" },
    { name: "J Abhishek", city: "Hyderabad" },
    { name: "Sai Kiran K", city: "Ongole" },
    { name: "Durga Prasad", city: "Palakollu" },
    { name: "punnarao kancherla", city: "Vijayawada" },
    { name: "Rajashekar T", city: "Tirupathi" },
    { name: "Karthik K", city: "Jagitial" },
    { name: "Rathnavalli D", city: "Rajamahendravaram" },
    { name: "K Sai charan", city: "Bengauru" },
    { name: "Sonia D", city: "Hyderabad" },
    { name: "Naveen Kumar M", city: "Hyderabad" },
    { name: "Karuvu Prabhakar Rao", city: "Akividu" },
    { name: "Sathyasai Pamarthi", city: "Kakinada, AP" },
    { name: "Manikanta", city: "Mudapaka" },
    { name: "Raju Thrilok", city: "Hyderabad" },
    { name: " Uma Maheshwari R", city: "Vijayawada" },
    { name: "Aravind", city: "Parvipuram" },
    { name: "Srujana Velpula", city: "Calfornia" },
  ];

  function getMembersData() {
    const membersNames = people.map(function (value) {
      return <Member name={value.name} city={value.city} />;
    });
    return membersNames;
  }

  return (
    <div className="App">
      <h1 style={{ backgroundColor: "blue", textAlign: "Center" }}>
        First Batch is Best Batch
      </h1>
      <AboutUs />
      <div className="members-container">
        {getMembersData()}
        {/* {people.map(function (member) {
          return <Member name={member.name} city={member.city} />;
        })} */}
        {/* <Member name="Charan" city="Hyderabad" />
        <Member name="Maruthi" city="Guntur" />
        <Member name="Valli" city="Banglore" /> */}
      </div>
    </div>
  );
}
export default App;
