function Greeting({ name }) {
  // Inline CSS style object
  const styles = {
    backgroundColor: "#d1e7dd",  // light green background
    color: "#0f5132",            // dark green text
    padding: "15px",
    borderRadius: "10px",
    textAlign: "center",
    fontSize: "20px",
    fontFamily: "Arial, sans-serif",
    margin: "20px auto",
    width: "250px"
  };

  return (
    <div style={styles}>
      Hello, {name}!
    </div>
  );
}

export default Greeting;



