let CurrentTime = () => {
  const time = new Date();

  return (
    <p className="lead">
      THis is the curent Time:
      {time.toLocaleTimeString()} - {""}
      {time.toLocaleDateString()}
    </p>
  );
};

export default CurrentTime;
