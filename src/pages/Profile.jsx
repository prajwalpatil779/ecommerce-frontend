import { useEffect, useState } from "react";
import { apiRequest } from "../api/api";
import { getToken } from "../utils/auth";

function Profile() {
  const token = getToken();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: ""
  });

  useEffect(() => {
    apiRequest("/profile", "GET", null, token).then((data) => {
      setForm(data);
    });
  }, []);

  const updateProfile = async () => {
    await apiRequest("/profile", "PUT", form, token);
    alert("Profile updated");
  };

  return (
    <div>
      <h2>👤 My Profile</h2>

      <input
        placeholder="Name"
        value={form.name || ""}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        placeholder="Email"
        value={form.email || ""}
        disabled
      />

      <input
        placeholder="Phone"
        value={form.phone || ""}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
      />

      <input
        placeholder="Address"
        value={form.address || ""}
        onChange={(e) => setForm({ ...form, address: e.target.value })}
      />

      <input
        placeholder="City"
        value={form.city || ""}
        onChange={(e) => setForm({ ...form, city: e.target.value })}
      />

      <input
        placeholder="State"
        value={form.state || ""}
        onChange={(e) => setForm({ ...form, state: e.target.value })}
      />

      <button onClick={updateProfile}>Save Profile</button>
    </div>
  );
}

export default Profile;
