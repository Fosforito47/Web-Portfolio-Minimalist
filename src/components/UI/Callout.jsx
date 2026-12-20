function Callout({ title, children }) {
  return (
    <div className="tut-callout">
      <p className="tut-callout__title">{title}</p>
      {children}
    </div>
  );
}

export default Callout;
