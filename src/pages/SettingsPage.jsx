import { useState } from "react";

const DEFAULT_SETTINGS = {
  firstResponseMinutes: "15",
  resolutionHours: "4",
  autoAssign: true,
  escalateBreaches: true,
  aiSuggestions: true,
  confidenceThreshold: "80",
};

export default function SettingsPage() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [saved, setSaved] = useState(false);

  function updateSetting(name, value) {
    setSettings((currentSettings) => ({
      ...currentSettings,
      [name]: value,
    }));
    setSaved(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSaved(true);
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Settings</h1>
          <p>
            Configure SLA policies, routing rules, and AI assist preferences.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="settings-grid">
          <section className="card">
            <div className="section-heading">
              <div>
                <h3>SLA Configuration</h3>
                <p>Set response and resolution targets.</p>
              </div>
            </div>

            <div className="form-row">
              <label htmlFor="first-response">First response target</label>
              <div className="input-with-unit">
                <input
                  id="first-response"
                  type="number"
                  min="1"
                  value={settings.firstResponseMinutes}
                  onChange={(event) =>
                    updateSetting("firstResponseMinutes", event.target.value)
                  }
                />
                <span>minutes</span>
              </div>
            </div>

            <div className="form-row">
              <label htmlFor="resolution-target">Resolution target</label>
              <div className="input-with-unit">
                <input
                  id="resolution-target"
                  type="number"
                  min="1"
                  value={settings.resolutionHours}
                  onChange={(event) =>
                    updateSetting("resolutionHours", event.target.value)
                  }
                />
                <span>hours</span>
              </div>
            </div>
          </section>

          <section className="card">
            <div className="section-heading">
              <div>
                <h3>Routing Rules</h3>
                <p>Control assignment and escalation behavior.</p>
              </div>
            </div>

            <label className="toggle-row">
              <span>
                <strong>Automatic assignment</strong>
                <small>Route new tickets to available agents.</small>
              </span>
              <input
                type="checkbox"
                checked={settings.autoAssign}
                onChange={(event) =>
                  updateSetting("autoAssign", event.target.checked)
                }
              />
            </label>

            <label className="toggle-row">
              <span>
                <strong>Escalate SLA breaches</strong>
                <small>Move breached tickets to the senior queue.</small>
              </span>
              <input
                type="checkbox"
                checked={settings.escalateBreaches}
                onChange={(event) =>
                  updateSetting("escalateBreaches", event.target.checked)
                }
              />
            </label>
          </section>

          <section className="card">
            <div className="section-heading">
              <div>
                <h3>AI Assist</h3>
                <p>Manage suggestions and confidence requirements.</p>
              </div>
            </div>

            <label className="toggle-row">
              <span>
                <strong>Enable AI suggestions</strong>
                <small>Show response suggestions for selected tickets.</small>
              </span>
              <input
                type="checkbox"
                checked={settings.aiSuggestions}
                onChange={(event) =>
                  updateSetting("aiSuggestions", event.target.checked)
                }
              />
            </label>

            <div className="form-row">
              <label htmlFor="confidence-threshold">
                Minimum confidence threshold
              </label>
              <div className="input-with-unit">
                <input
                  id="confidence-threshold"
                  type="number"
                  min="0"
                  max="100"
                  value={settings.confidenceThreshold}
                  onChange={(event) =>
                    updateSetting("confidenceThreshold", event.target.value)
                  }
                />
                <span>%</span>
              </div>
            </div>
          </section>
        </div>

        <div className="settings-actions">
          {saved && (
            <p className="save-message" role="status">
              Settings saved for this session.
            </p>
          )}
          <button type="submit" className="primary-button">
            Save Settings
          </button>
        </div>
      </form>
    </div>
  );
}
