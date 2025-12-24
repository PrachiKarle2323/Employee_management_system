import React, { useState } from "react";
import axios from "axios";

const Addemployee = () => {
  const [employee, setEmp] = useState({
    emp_name: "",
    emp_email: "",
    emp_role: "",
    emp_mobile: "",
  });
  const handle = (e) => {
    try {
      e.preventDefault();
      axios.post("http://localhost:3000/employee", employee);
      alert("Employee added successfully!!");
      setEmp({emp_name:"",emp_email:"",emp_role:"",emp_mobile:""});
    } 
    catch (err) {
        alert(err.message);
    }
  };

  return (
    <>
      <div className="row m-0 p-3">
        <h2 className="text-center fw-bold">Employee Management System</h2>
        <div className="col-lg-6 col-md-8 col-12 m-auto p-3">
          <form action="" className="w-100" onSubmit={(e) => handle(e)}>
            <div className="form-group my-3">
              <label>Name</label>
              <input
                type="text"
                value={employee.emp_name}
                name="emp_name"
                onChange={(e) =>
                  setEmp({ ...employee, emp_name: e.target.value })
                }
                className="form-control"
                placeholder="Enter employee name..."
                required
              />
            </div>
            <div className="form-group my-3">
              <label>Email</label>
              <input
                type="email"
                value={employee.emp_email}
                name="emp_email"
                onChange={(e) =>
                  setEmp({ ...employee, emp_email: e.target.value })
                }
                className="form-control"
                placeholder="Enter employee email..."
                required
              />
            </div>
            <div className="form-group my-3">
              <label>Role</label>
              <input
                type="text"
                value={employee.emp_role}
                name="emp_role"
                onChange={(e) =>
                  setEmp({ ...employee, emp_role: e.target.value })
                }
                className="form-control"
                placeholder="Enter employee role..."
                required
              />
            </div>
            <div className="form-group my-3">
              <label>Phone</label>
              <input
                type="number"
                value={employee.emp_mobile}
                name="emp_mobile"
                onChange={(e) =>
                  setEmp({ ...employee, emp_mobile: e.target.value })
                }
                className="form-control"
                placeholder="Enter mobile number..."
                required
              />
            </div>
            <div className="form-group my-5 text-center">
              <button className="btn btn-outline-dark">Add Employee</button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Addemployee;
