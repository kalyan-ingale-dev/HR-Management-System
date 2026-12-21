import { useEffect, useState } from "react";
import {
  Settings as SettingsIcon,
  Building2,
  Mail,
  MapPin,
  Palette,
  Save,
} from "lucide-react";

import "./Settings.css";

const defaultSettings = {
  application_name: "PeopleCore",
  company_name: "My Company",
  company_email: "",
  company_address: "",
  theme: "light",
};

function Settings() {
  const [settings, setSettings] = useState(defaultSettings);
  const [message, setMessage] = useState("");

  // Load saved settings
  useEffect(() => {
    try {
      const saved = localStorage.getItem("peoplecore_settings");

      if (saved) {
        const parsed = JSON.parse(saved);

        const updatedSettings = {
          ...defaultSettings,
          ...parsed,
        };

        setSettings(updatedSettings);
        applyTheme(updatedSettings.theme);
      } else {
        applyTheme("light");
      }
    } catch (error) {
      console.error("Settings loading error:", error);
      applyTheme("light");
    }
  }, []);

  // Apply theme
  const applyTheme = (theme) => {
    document.documentElement.setAttribute(
      "data-theme",
      theme
    );
  };

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setSettings((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Save settings
  const handleSubmit = (event) => {
    event.preventDefault();

    try {
      localStorage.setItem(
        "peoplecore_settings",
        JSON.stringify(settings)
      );

      applyTheme(settings.theme);

      setMessage("Settings saved successfully!");

      setTimeout(() => {
        setMessage("");
      }, 3000);
    } catch (error) {
      console.error("Settings save error:", error);
      setMessage("Unable to save settings.");
    }
  };

  return (
    <div className="settings-page">

      <div className="settings-heading">
        <div>
          <h2>Application Settings</h2>
          <p>Manage your PeopleCore application preferences.</p>
        </div>

        <SettingsIcon size={30} />
      </div>

      <form onSubmit={handleSubmit}>

        <div className="settings-card">

          <h3>
            <Building2 size={20} />
            General Settings
          </h3>

          <div className="settings-grid">

            <div className="settings-field">
              <label>Application Name</label>

              <input
                type="text"
                name="application_name"
                value={settings.application_name}
                onChange={handleChange}
              />
            </div>

            <div className="settings-field">
              <label>Company Name</label>

              <input
                type="text"
                name="company_name"
                value={settings.company_name}
                onChange={handleChange}
              />
            </div>

            <div className="settings-field">
              <label>
                <Mail size={15} />
                Company Email
              </label>

              <input
                type="email"
                name="company_email"
                value={settings.company_email}
                onChange={handleChange}
                placeholder="company@example.com"
              />
            </div>

            <div className="settings-field">
              <label>
                <MapPin size={15} />
                Company Address
              </label>

              <input
                type="text"
                name="company_address"
                value={settings.company_address}
                onChange={handleChange}
                placeholder="Enter company address"
              />
            </div>

          </div>

        </div>

        <div className="settings-card">

          <h3>
            <Palette size={20} />
            Appearance Settings
          </h3>

          <div className="settings-field">

            <label>Select Theme</label>

            <select
              name="theme"
              value={settings.theme}
              onChange={handleChange}
            >
              <option value="light">Light Mode</option>
              <option value="dark">Dark Mode</option>
            </select>

          </div>

        </div>

        {message && (
          <div className="settings-message">
            {message}
          </div>
        )}

        <button
          type="submit"
          className="settings-save-btn"
        >
          <Save size={18} />
          Save Settings
        </button>

      </form>

    </div>
  );
}

export default Settings;