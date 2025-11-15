import React, { useState } from "react";
import CustomerService from "../api/CustomerService";

function AddCustomer() {
  const [formData, setFormData] = useState({
    customerName: "",
    city: "",
    phone: "",
    email: "",
    purchaseDetails: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    CustomerService.addCustomer(formData)
      .then((response) => {
        alert("Customer Added Successfully!");
        console.log(response.data);

        setFormData({
          customerName: "",
          city: "",
          phone: "",
          email: "",
          purchaseDetails: ""
        });
      })
      .catch((error) => {
        console.error(error);
        alert("Error: " + error.message);
      });
  };

  return (
    <div className="form-container">
      <h2>Add Customer</h2>

      <form onSubmit={handleSubmit}>
        <input type="text" name="customerName" placeholder="Customer Name"
               value={formData.customerName} onChange={handleChange} required />

        <input type="text" name="city" placeholder="City"
               value={formData.city} onChange={handleChange} required />

        <input type="text" name="phone" placeholder="Phone Number"
               value={formData.phone} onChange={handleChange} required />

        <input type="email" name="email" placeholder="Email"
               value={formData.email} onChange={handleChange} required />

        <textarea name="purchaseDetails" placeholder="Purchase Details"
                  value={formData.purchaseDetails} onChange={handleChange} required />

        <button type="submit">Add Customer</button>
      </form>
    </div>
  );
}

export default AddCustomer;
