import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CustomerService from "../api/CustomerService";

function UpdateCustomer() {
  const { id } = useParams();

  const [formData, setFormData] = useState({
    customerName: "",
    city: "",
    phone: "",
    email: "",
    purchaseDetails: ""
  });

  useEffect(() => {
    CustomerService.getCustomerById(id).then((res) => {
      setFormData(res.data);
    });
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    CustomerService.updateCustomer(id, formData)
      .then(() => {
        alert("Customer Updated!");
        window.location.href = "/";
      })
      .catch((err) => alert("Error: " + err));
  };

  return (
    <div className="form-container">
      <h2>Update Customer</h2>

      <form onSubmit={handleSubmit}>
        <input type="text" name="customerName" value={formData.customerName} onChange={handleChange} />
        <input type="text" name="city" value={formData.city} onChange={handleChange} />
        <input type="text" name="phone" value={formData.phone} onChange={handleChange} />
        <input type="email" name="email" value={formData.email} onChange={handleChange} />
        <textarea name="purchaseDetails" value={formData.purchaseDetails} onChange={handleChange} />
        
        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default UpdateCustomer;
