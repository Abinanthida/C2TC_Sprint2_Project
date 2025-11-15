import React, { useEffect, useState } from "react";
import CustomerService from "../api/CustomerService";

function CustomerList() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = () => {
    CustomerService.getAllCustomers().then((res) => {
      setCustomers(res.data);
    });
  };

  const deleteCustomer = (id) => {
    if (window.confirm("Are you sure to delete?")) {
      CustomerService.deleteCustomer(id).then(() => {
        loadCustomers();
      });
    }
  };

  return (
    <div className="list-container">
      <h2>Customer List</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>City</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Purchase Details</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {customers.map((c) => (
            <tr key={c.customerId}>
              <td>{c.customerName}</td>
              <td>{c.city}</td>
              <td>{c.phone}</td>
              <td>{c.email}</td>
              <td>{c.purchaseDetails}</td>
              <td>
                <button onClick={() => window.location.href = `/update/${c.customerId}`}>
                  Edit
                </button>
                <button onClick={() => deleteCustomer(c.customerId)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}

export default CustomerList;
