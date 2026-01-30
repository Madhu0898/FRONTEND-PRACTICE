import React from "react";
import { useEffect, useState } from "react";

import "./App.css";
import Title from "./components/title/Title";
import Counter from "./components/counter/Counter";
import Button from "./components/button/Button";

// const posts = [
//   {
//     userId: 1,
//     id: 1,
//     title:
//       "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
//     body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto",
//   },
//   {
//     userId: 1,
//     id: 2,
//     title: "qui est esse",
//     body: "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla",
//   },
//   {
//     userId: 1,
//     id: 3,
//     title: "ea molestias quasi exercitationem repellat qui ipsa sit aut",
//     body: "et iusto sed quo iure\nvoluptatem occaecati omnis eligendi aut ad\nvoluptatem doloribus vel accusantium quis pariatur\nmolestiae porro eius odio et labore et velit aut",
//   },
//   {
//     userId: 1,
//     id: 4,
//     title: "eum et est occaecati",
//     body: "ullam et saepe reiciendis voluptatem adipisci\nsit amet autem assumenda provident rerum culpa\nquis hic commodi nesciunt rem tenetur doloremque ipsam iure\nquis sunt voluptatem rerum illo velit",
//   },
//   {
//     userId: 1,
//     id: 5,
//     title: "nesciunt quas odio",
//     body: "repudiandae veniam quaerat sunt sed\nalias aut fugiat sit autem sed est\nvoluptatem omnis possimus esse voluptatibus quis\nest aut tenetur dolor neque",
//   },
// ];

function App() {
  const [currentScore, setCurrentScore] = useState(0);
  const [posts, setPosts] = useState([]);

  // let randomNumber = 0;
  function getRandomNumber() {
    // create a button with name generate randomno, on clicking rndm button 10 different rndm nos should be dispalied and then user should be able to select any one no and , on selecting that user no output should be displaied in the screen you hae selected this number.
    // console.log("randomnumber", randomNumber);

    const randomNumber = Math.floor(Math.random() * 10);
    console.log("randomNumber", randomNumber);
    const updatedScore = currentScore + randomNumber;
    // console.log("UpdatedScore", updatedScore);

    setCurrentScore(updatedScore);
  }
  useEffect(function () {
    console.log("hii hii hii");
  }, []);
  useEffect(function () {
    console.log("hello hello hello");
  }, []);

  useEffect(
    function () {
      console.log("NetWork useEffect");
      async function getData() {
        const fetchResult = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
        );
        console.log("fetchResult", fetchResult);

        const result = await fetchResult.json();
        setPosts(result);
        console.log("result", result);
      }
      if (currentScore % 5 === 0) {
        getData();
      }
    },
    [currentScore],
  );

  console.log("I am app component");

  return (
    <div className="App">
      <Title title="My World" />
      <Counter value={currentScore} />
      <Button title="Increment" onClick={getRandomNumber} />

      {posts.map(function (post) {
        const { title, id, userId } = post;
        return <h2>{title}</h2>;
      })}
    </div>
  );
}

export default App;
