import React from "react";
import "./notFound.css";

const NotFound = () => {
  return (
    <>
      <h1>404 Error Page #3</h1>
      <section class="error-container">
        <span>4</span>
        <span>
          <span class="screen-reader-text">0</span>
        </span>
        <span>4</span>
      </section>
      <div class="link-container">
        <a target="_self" href="http://localhost:3000//" class="more-link">
          Click here to return to the main page.
        </a>
      </div>
    </>
  );
};

export default NotFound;
