import React, { useState } from "react";

export default function BookManager() {
  const [books, setBooks] = useState([
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
    { title: "To Kill a Mockingbird", author: "Harper Lee" }
  ]);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [search, setSearch] = useState("");

  const addBook = () => {
    if (!title || !author) return;
    setBooks([...books, { title, author }]);
    setTitle("");
    setAuthor("");
  };

  const removeBook = (index) => {
    setBooks(books.filter((_, i) => i !== index));
  };

  const filtered = books.filter((b) =>
    b.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Library Management System</h1>

      <input
        placeholder="Search books..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="form">
        <input
          placeholder="Book Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <button onClick={addBook}>Add Book</button>
      </div>

      {filtered.map((b, i) => (
        <div className="book" key={i}>
          <div>
            <h3>{b.title}</h3>
            <p>{b.author}</p>
          </div>

          <button className="remove" onClick={() => removeBook(i)}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}