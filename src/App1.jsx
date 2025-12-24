import { useEffect, useState } from "react";
import Addemployee from "./Addemployee";
import "./App.css";
import axios from "axios";

function App1() {
  //read employee data
  let [employee, setEmp] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);

  const fetchdata = async () => {
    var d = await axios.get("http://localhost:3000/employee");
    setEmp(d.data);
    setFilteredEmployees(d.data);
  };

  useEffect(() => {
    fetchdata();
  }, []);

  //delete employee data
  const deleteEmp = async (id) => {
    await axios.delete(`http://localhost:3000/employee/${id}`);
    const updated = employee.filter((val, i) => {
      return val.id !== id;
    });
    setEmp(updated);
    setFilteredEmployees(updated);

    alert("Employee deleted successfully!!");
  };

  //filter by employee role
  const [emprole, setEmprole] = useState("");

  const filterByRole = () => {
    if (emprole) {
      const filterdata=employee.filter((val) => {
        return val.emp_role === emprole;
      });
      setFilteredEmployees(filterdata);
    }
    else{
      alert("Enter role for filtering!");
    }
  };
  return (
    <>
      <Addemployee />

      <div className="row m-0 p-0">
        <div className="col-12 m-0 px-5 py-3">
          <div className="row m-0 px-5 py-0">
            <h3 className="col-md-6 text-center">Employee List</h3>
            <div className="col-lg-4 col-md-6 d-flex">
              <input
                type="search"
                className="form-control"
                value={emprole}
                onChange={(e) => setEmprole(e.target.value)}
                placeholder="Enter employee role..."
              />
              <button
                className="btn btn-primary"
                onClick={() => filterByRole()}
              >
                <i className="bi bi-search text-light"></i>
              </button>
            </div>
          </div>
        </div>

        <div className="col-lg-7 col-md-10 col-12 m-0 p-3 m-auto">
          <table className="table table-hover table-bordered">
            <thead>
              <tr>
                <th>Id</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Phone</th>
                <th></th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((val, i) => {
                return (
                  <tr key={val.id}>
                    <td>{val.id}</td>
                    <td>{val.emp_name}</td>
                    <td>{val.emp_email}</td>
                    <td>{val.emp_role}</td>
                    <td>{val.emp_mobile}</td>
                    <td>
                      <a href={`/edit_emp/${val.id}`}>
                        <i className="bi bi-pencil-square text-success fw-bold"></i>
                      </a>
                    </td>
                    <td>
                      <i
                        className="bi bi-trash3 text-danger fw-bold"
                        onClick={() => deleteEmp(val.id)}
                      ></i>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default App1;
