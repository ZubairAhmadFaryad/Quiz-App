function AddTodo() {
  return (
    <div className="container text-center">
      <div className="row kg-row">
        <div className="col-6">
          <input
            className="inputData"
            type="text"
            placeholder="Enter Todo Here"
          />
        </div>
        <div className="col-4">
          <input className="inputData" type="date" />
        </div>
        <div className="col-2">
          <button type="button" className="btn btn-success kg-button">
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddTodo;
