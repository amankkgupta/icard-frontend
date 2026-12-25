
"use client";

import { useState } from "react";
import {
  Camera,
  ArrowRight,
  BriefcaseBusiness,
} from "lucide-react";

// User details interface
export interface UserDetails {
  name: string;
  email: string;
  age: string;
  gender: string;
  department: string;
  image: string;
  additionalDetails: Record<string, string>;
}

// Form props
interface VCardFormProps {
  onSubmit: (details: UserDetails) => void;
}

// Department field interface
interface DepartmentField {
  name: string;
  required: boolean;
}

// Department-specific fields
const departmentFields: Record<string, DepartmentField[]> = {
  "Gym / Fitness": [
    { name: "Gym Name", required: true },
    { name: "Membership ID", required: false },
    { name: "Role", required: true },
  ],

  Student: [
    { name: "School / College Name", required: true },
    { name: "Course", required: true },
    { name: "Roll Number", required: false },
    { name: "Year", required: true },
  ],

  Engineer: [
    { name: "Company Name", required: true },
    { name: "Engineering Branch", required: true },
    { name: "Designation", required: true },
  ],

  Doctor: [
    { name: "Hospital / Clinic Name", required: true },
    { name: "Specialization", required: true },
    { name: "Registration Number", required: false },
  ],

  Teacher: [
    { name: "School / College Name", required: true },
    { name: "Subject", required: true },
    { name: "Designation", required: true },
  ],

  Business: [
    { name: "Business Name", required: true },
    { name: "Industry", required: true },
    { name: "Designation", required: true },
  ],

  "IT Professional": [
    { name: "Company Name", required: true },
    { name: "Job Role", required: true },
    { name: "Employee ID", required: false },
  ],

  Designer: [
    { name: "Company / Studio Name", required: true },
    { name: "Design Specialization", required: true },
    { name: "Designation", required: true },
  ],

  Lawyer: [
    { name: "Law Firm Name", required: true },
    { name: "Specialization", required: true },
    { name: "Bar Registration Number", required: false },
  ],

  Other: [
    { name: "Organization Name", required: false },
    { name: "Profession", required: true },
    { name: "Designation", required: false },
  ],
};

export default function VCardForm({
  onSubmit,
}: VCardFormProps) {
  // Main form state
  const [details, setDetails] = useState<UserDetails>({
    name: "",
    email: "",
    age: "",
    gender: "",
    department: "",
    image: "",
    additionalDetails: {},
  });

  // Error state
  const [error, setError] = useState("");

  // Get fields for the selected department
  const selectedFields =
    departmentFields[details.department] || [];

  // Handle normal input changes
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setDetails((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  // Handle department selection
  const handleDepartmentChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const selectedDepartment = e.target.value;

    setDetails((previous) => ({
      ...previous,
      department: selectedDepartment,

      // Clear previous department-specific details
      additionalDetails: {},
    }));

    setError("");
  };

  // Handle department-specific input fields
  const handleAdditionalChange = (
    fieldName: string,
    value: string
  ) => {
    setDetails((previous) => ({
      ...previous,
      additionalDetails: {
        ...previous.additionalDetails,
        [fieldName]: value,
      },
    }));

    setError("");
  };

  // Handle profile picture upload
  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    // Validate image format
    if (!allowedTypes.includes(file.type)) {
      setError(
        "Please upload a JPG, PNG or WEBP image."
      );
      return;
    }

    // Validate image size
    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5MB.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setDetails((previous) => ({
        ...previous,
        image: reader.result as string,
      }));

      setError("");
    };

    reader.onerror = () => {
      setError("Unable to read the selected image.");
    };

    reader.readAsDataURL(file);
  };

  // Handle form submission
  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    // Validate profile picture
    if (!details.image) {
      setError("Please upload your profile picture.");
      return;
    }

    // Validate department
    if (!details.department) {
      setError("Please select your department.");
      return;
    }

    // Validate required department-specific fields
    for (const field of selectedFields) {
      const value =
        details.additionalDetails[field.name];

      if (field.required && !value?.trim()) {
        setError(`Please enter ${field.name}.`);
        return;
      }
    }

    // Remove empty optional fields
    const cleanedAdditionalDetails =
      Object.fromEntries(
        Object.entries(details.additionalDetails)
          .filter(([, value]) => value.trim() !== "")
          .map(([key, value]) => [key, value.trim()])
      );

    setError("");

    // Send all user details to the parent component
    onSubmit({
      ...details,
      name: details.name.trim(),
      email: details.email.trim(),
      additionalDetails: cleanedAdditionalDetails,
    });
  };

  return (
    <form
      className="details-form"
      onSubmit={handleSubmit}
    >
      <h2>Enter Your Details</h2>

      <p className="form-description">
        Fill in your information to generate your
        personalized V-Card.
      </p>

      {/* Profile Picture Upload */}

      <div className="upload-section">
        <label
          htmlFor="profile-image"
          className="upload-circle"
        >
          {details.image ? (
            <img
              src={details.image}
              alt="Profile preview"
            />
          ) : (
            <Camera size={35} />
          )}
        </label>

        <input
          type="file"
          id="profile-image"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleImageUpload}
          hidden
        />

        <p>Upload Profile Picture</p>

        <small>
          JPG, PNG or WEBP (Max 5MB)
        </small>
      </div>

      {/* Full Name */}

      <div className="form-group">
        <label htmlFor="name">Full Name</label>

        <input
          type="text"
          id="name"
          name="name"
          placeholder="Enter your full name"
          value={details.name}
          onChange={handleChange}
          maxLength={80}
          required
        />
      </div>

      {/* Email Address */}

      <div className="form-group">
        <label htmlFor="email">Email Address</label>

        <input
          type="email"
          id="email"
          name="email"
          placeholder="Enter your email address"
          value={details.email}
          onChange={handleChange}
          maxLength={120}
          required
        />
      </div>

      {/* Age and Gender */}

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="age">Age</label>

          <input
            type="number"
            id="age"
            name="age"
            placeholder="Enter your age"
            min="1"
            max="120"
            value={details.age}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="gender">Gender</label>

          <select
            id="gender"
            name="gender"
            value={details.gender}
            onChange={handleChange}
            required
          >
            <option value="">Select Gender</option>

            <option value="Male">Male</option>

            <option value="Female">Female</option>

            <option value="Other">Other</option>

            <option value="Prefer not to say">
              Prefer not to say
            </option>
          </select>
        </div>
      </div>

      {/* Department Dropdown */}

      <div className="form-group">
        <label htmlFor="department">
          Department
        </label>

        <select
          id="department"
          name="department"
          value={details.department}
          onChange={handleDepartmentChange}
          required
        >
          <option value="">
            Select Department
          </option>

          {Object.keys(departmentFields).map(
            (department) => (
              <option
                key={department}
                value={department}
              >
                {department}
              </option>
            )
          )}
        </select>
      </div>

      {/* Dynamic Department-Specific Fields */}

      {details.department && (
        <div className="department-section">
          <div className="department-heading">
            <BriefcaseBusiness size={22} />

            <h3>
              {details.department} Details
            </h3>
          </div>

          <p className="department-description">
            Enter additional information related
            to your selected department.
          </p>

          {selectedFields.map((field, index) => (
            <div
              className="form-group"
              key={`${details.department}-${field.name}`}
            >
              <label htmlFor={`additional-${index}`}>
                {field.name}

                {!field.required && (
                  <span className="optional-label">
                    {" "}(Optional)
                  </span>
                )}
              </label>

              <input
                type="text"
                id={`additional-${index}`}
                placeholder={`Enter ${field.name.toLowerCase()}`}
                value={
                  details.additionalDetails[
                    field.name
                  ] || ""
                }
                onChange={(e) =>
                  handleAdditionalChange(
                    field.name,
                    e.target.value
                  )
                }
                maxLength={100}
                required={field.required}
              />
            </div>
          ))}

          <p className="department-description">
            Only enter information you are
            comfortable sharing publicly on your
            card and QR code.
          </p>
        </div>
      )}

      {/* Error Message */}

      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}

      {/* View Designs Button */}

      <button
        type="submit"
        className="view-design-button"
      >
        View Designs
        <ArrowRight size={20} />
      </button>
    </form>
  );
}
