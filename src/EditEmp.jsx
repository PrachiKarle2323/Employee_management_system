import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const EditEmp = () => {
  const { id } = useParams();
  const nav=useNavigate();

  const [employee, setEmp] = useState({
    emp_name: "",
    emp_email: "",
    emp_role: "",
    emp_mobile: "",
  });

  const fetchdata = async () => {
    const res = await axios.get(`http://localhost:3000/employee/${id}`);
    setEmp(res.data);
  };

  useEffect(() => {
    fetchdata();
  }, [id]);

  const handle = async (e) => {
    e.preventDefault();
    await axios.put(`http://localhost:3000/employee/${id}`, employee);
    alert("Employee updated successfully");
    nav('/');
  };

  return (
    <>
      <div className="row m-0 p-3">
        <h2 className="text-center">Employee Management System</h2>
        <div className="col-lg-6 col-md-8 col-12 m-auto p-5">
          <form className="w-100" onSubmit={handle}>
            <div className="form-group my-3">
              <label>Name</label>
              <input
                type="text"
                value={employee.emp_name}
                onChange={(e) =>
                  setEmp({ ...employee, emp_name: e.target.value })
                }
                className="form-control"
                required
              />
            </div>

            <div className="form-group my-3">
              <label>Email</label>
              <input
                type="email"
                value={employee.emp_email}
                onChange={(e) =>
                  setEmp({ ...employee, emp_email: e.target.value })
                }
                className="form-control"
                required
              />
            </div>

            <div className="form-group my-3">
              <label>Role</label>
              <input
                type="text"
                value={employee.emp_role}
                onChange={(e) =>
                  setEmp({ ...employee, emp_role: e.target.value })
                }
                className="form-control"
                required
              />
            </div>

            <div className="form-group my-3">
              <label>Phone</label>
              <input
                type="number"
                value={employee.emp_mobile}
                onChange={(e) =>
                  setEmp({ ...employee, emp_mobile: e.target.value })
                }
                className="form-control"
                required
              />
            </div>

            <div className="form-group my-5 text-center">
              <button className="btn btn-outline-dark">Edit Employee</button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default EditEmp;
