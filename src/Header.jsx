function Header() {
  return (
    <header style={{ position: "fixed",
  top: 0,
  width: "100%",
  display: "flex",
  backgroundColor: "lightblue",
  padding: "10px",
  textAlign: "center",
  zIndex: 1000}}>
      <h1 style={{ margin: 0 }}> My React App </h1>
    </header>
  );
}

export default Header;
