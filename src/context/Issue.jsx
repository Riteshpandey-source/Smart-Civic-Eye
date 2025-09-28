import React, { useState } from "react";

const initialIssueState = {
  title: "",
  description: "",
  photo_url: "",
  latitude: "",
  longitude: "",
  address: "",
  category: "",
  priority_score: 1,
  status: "pending",
  assigned_to: "",
  estimated_cost: "",
  actual_cost: "",
  resolution_date: "",
  citizen_feedback: "",
  admin_notes: "",
  is_spam: false,
  area: ""
};

const categories = [
  "pothole",
  "garbage",
  "streetlight",
  "water_issue",
  "electricity",
  "traffic",
  "other"
];

const statusOptions = ["pending", "seen", "in_progress", "resolved", "spam"];

const citizenFeedbackOptions = ["satisfied", "unsatisfied"];

function IssueForm() {
  const [issue, setIssue] = useState(initialIssueState);
  const [errors, setErrors] = useState({});

  // Validation for required fields and basic type checks
  const validate = () => {
    const newErrors = {};
    if (!issue.title.trim()) newErrors.title = "Title is required";
    if (!issue.description.trim()) newErrors.description = "Description is required";
    if (!issue.latitude || isNaN(issue.latitude)) newErrors.latitude = "Valid latitude is required";
    if (!issue.longitude || isNaN(issue.longitude)) newErrors.longitude = "Valid longitude is required";
    if (!issue.category) newErrors.category = "Category is required";
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setIssue((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formErrors = validate();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
    } else {
      setErrors({});
      // Here, process or send the issue data to API or backend
      console.log("Submitting issue:", issue);
      alert("Issue submitted successfully!");
      setIssue(initialIssueState); // Reset form after submission
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Report an Issue</h2>

      <label>
        Title*:
        <input
          type="text"
          name="title"
          value={issue.title}
          onChange={handleChange}
        />
        {errors.title && <span style={{ color: "red" }}>{errors.title}</span>}
      </label>
      <br />

      <label>
        Description*:
        <textarea
          name="description"
          value={issue.description}
          onChange={handleChange}
        />
        {errors.description && <span style={{ color: "red" }}>{errors.description}</span>}
      </label>
      <br />

      <label>
        Photo URL:
        <input
          type="url"
          name="photo_url"
          value={issue.photo_url}
          onChange={handleChange}
        />
      </label>
      <br />

      <label>
        Latitude*:
        <input
          type="number"
          name="latitude"
          value={issue.latitude}
          onChange={handleChange}
          step="any"
        />
        {errors.latitude && <span style={{ color: "red" }}>{errors.latitude}</span>}
      </label>
      <br />

      <label>
        Longitude*:
        <input
          type="number"
          name="longitude"
          value={issue.longitude}
          onChange={handleChange}
          step="any"
        />
        {errors.longitude && <span style={{ color: "red" }}>{errors.longitude}</span>}
      </label>
      <br />

      <label>
        Address:
        <input
          type="text"
          name="address"
          value={issue.address}
          onChange={handleChange}
        />
      </label>
      <br />

      <label>
        Category*:
        <select name="category" value={issue.category} onChange={handleChange}>
          <option value="">Select category</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        {errors.category && <span style={{ color: "red" }}>{errors.category}</span>}
      </label>
      <br />

      <label>
        Priority Score (1-10):
        <input
          type="number"
          name="priority_score"
          value={issue.priority_score}
          min="1"
          max="10"
          onChange={handleChange}
        />
      </label>
      <br />

      <label>
        Status:
        <select name="status" value={issue.status} onChange={handleChange}>
          {statusOptions.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </label>
      <br />

      <label>
        Assigned to:
        <input
          type="text"
          name="assigned_to"
          value={issue.assigned_to}
          onChange={handleChange}
        />
      </label>
      <br />

      <label>
        Estimated Cost:
        <input
          type="number"
          name="estimated_cost"
          value={issue.estimated_cost}
          onChange={handleChange}
          step="any"
        />
      </label>
      <br />

      <label>
        Actual Cost:
        <input
          type="number"
          name="actual_cost"
          value={issue.actual_cost}
          onChange={handleChange}
          step="any"
        />
      </label>
      <br />

      <label>
        Resolution Date:
        <input
          type="date"
          name="resolution_date"
          value={issue.resolution_date}
          onChange={handleChange}
        />
      </label>
      <br />

      <label>
        Citizen Feedback:
        <select name="citizen_feedback" value={issue.citizen_feedback} onChange={handleChange}>
          <option value="">Select feedback</option>
          {citizenFeedbackOptions.map((fb) => (
            <option key={fb} value={fb}>
              {fb}
            </option>
          ))}
        </select>
      </label>
      <br />

      <label>
        Admin Notes:
        <textarea
          name="admin_notes"
          value={issue.admin_notes}
          onChange={handleChange}
        />
      </label>
      <br />

      <label>
        Is Spam:
        <input
          type="checkbox"
          name="is_spam"
          checked={issue.is_spam}
          onChange={handleChange}
        />
      </label>
      <br />

      <label>
        Area:
        <input
          type="text"
          name="area"
          value={issue.area}
          onChange={handleChange}
        />
      </label>
      <br />

      <button type="submit">Submit Issue</button>
    </form>
  );
}

export default IssueForm;
